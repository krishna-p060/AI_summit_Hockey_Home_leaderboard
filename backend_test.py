import requests
import sys
from datetime import datetime
import json
import io

class HockeyLeaderboardAPITester:
    def __init__(self, base_url="https://game-scores-tracker.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, check_response=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if endpoint else self.base_url
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            response_data = None
            
            if success:
                try:
                    # Try to parse JSON if possible
                    if 'application/json' in response.headers.get('Content-Type', ''):
                        response_data = response.json()
                    elif 'application/vnd.openxmlformats' in response.headers.get('Content-Type', ''):
                        # Excel file response
                        response_data = {"file_size": len(response.content), "content_type": response.headers.get('Content-Type')}
                    else:
                        response_data = {"content_length": len(response.content)}
                except:
                    response_data = {"raw_content": response.text[:200]}
                
                # Additional response checks
                if check_response and response_data:
                    if not check_response(response_data):
                        success = False
                        print(f"❌ Failed - Response validation failed")
                    
                if success:
                    self.tests_passed += 1
                    print(f"✅ Passed - Status: {response.status_code}")
                    if response_data and isinstance(response_data, dict):
                        print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")

            self.test_results.append({
                "test": name,
                "success": success,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "response_data": response_data
            })
            
            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "test": name,
                "success": False,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root Endpoint",
            "GET",
            "",
            200,
            check_response=lambda r: "Hockey Home AI Summit Leaderboard API" in r.get("message", "")
        )

    def test_get_empty_players(self):
        """Test getting players when empty"""
        success, response = self.run_test(
            "Get Empty Players List",
            "GET",
            "players",
            200,
            check_response=lambda r: isinstance(r, list) and len(r) == 0
        )
        return success, response

    def test_add_player(self, name, score, email, phone, consent=True):
        """Test adding a player"""
        data = {
            "name": name,
            "score": score,
            "email": email,
            "phone": phone,
            "consent": consent
        }
        
        success, response = self.run_test(
            f"Add Player - {name}",
            "POST",
            "players",
            200,
            data=data,
            check_response=lambda r: (
                r.get("name") == name and 
                r.get("score") == score and
                r.get("email") == email and
                r.get("phone") == phone and
                r.get("consent") == consent and
                "id" in r and
                "created_at" in r
            )
        )
        return success, response

    def test_get_players_sorted(self):
        """Test getting players sorted by score descending"""
        success, response = self.run_test(
            "Get Players Sorted by Score",
            "GET",
            "players",
            200,
            check_response=lambda r: (
                isinstance(r, list) and
                len(r) > 0 and
                all("name" in player and "score" in player for player in r) and
                # Check if sorted by score descending
                all(r[i]["score"] >= r[i+1]["score"] for i in range(len(r)-1))
            )
        )
        return success, response

    def test_export_excel(self):
        """Test Excel export functionality"""
        success, response = self.run_test(
            "Export Players to Excel",
            "GET",
            "players/export",
            200,
            check_response=lambda r: (
                "file_size" in r and r["file_size"] > 0 and
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" in r.get("content_type", "")
            )
        )
        return success, response

    def test_reset_players(self):
        """Test resetting all players"""
        success, response = self.run_test(
            "Reset All Players",
            "DELETE", 
            "players",
            200,
            check_response=lambda r: "deleted_count" in r
        )
        return success, response

    def test_validation_missing_fields(self):
        """Test validation for missing required fields"""
        incomplete_data = {
            "name": "Test Player",
            "score": 100,
            # missing email, phone, consent
        }
        
        success, response = self.run_test(
            "Validation - Missing Required Fields",
            "POST",
            "players",
            422,  # Unprocessable Entity for validation errors
        )
        return success, response

    def test_validation_invalid_score(self):
        """Test validation for invalid score (non-integer)"""
        invalid_data = {
            "name": "Test Player",
            "score": "not-a-number",
            "email": "test@example.com",
            "phone": "+1234567890",
            "consent": True
        }
        
        success, response = self.run_test(
            "Validation - Invalid Score Type",
            "POST",
            "players",
            422,  # Unprocessable Entity for validation errors
        )
        return success, response

def main():
    print("🏒 Hockey Home AI Summit Leaderboard API Tests")
    print("=" * 50)
    
    tester = HockeyLeaderboardAPITester()
    
    # Test sequence
    print("\n📋 Running comprehensive API tests...")
    
    # 1. Test root endpoint
    tester.test_root_endpoint()
    
    # 2. Test empty players list
    tester.test_get_empty_players()
    
    # 3. Test validation with incomplete data
    tester.test_validation_missing_fields()
    tester.test_validation_invalid_score()
    
    # 4. Add multiple players with different scores
    test_players = [
        ("Alice Johnson", 2500, "alice@example.com", "+1234567890"),
        ("Bob Smith", 1800, "bob@example.com", "+1987654321"),
        ("Carol Davis", 3200, "carol@example.com", "+1122334455"),
        ("David Wilson", 2100, "david@example.com", "+1555666777"),
        ("Eva Brown", 2800, "eva@example.com", "+1888999000"),
    ]
    
    added_players = []
    for name, score, email, phone in test_players:
        success, player_data = tester.test_add_player(name, score, email, phone)
        if success:
            added_players.append(player_data)
    
    # 5. Test getting players sorted by score
    success, sorted_players = tester.test_get_players_sorted()
    if success and sorted_players:
        print(f"\n📊 Player Rankings:")
        for i, player in enumerate(sorted_players, 1):
            print(f"   {i}. {player['name']} - {player['score']} points")
    
    # 6. Test Excel export
    tester.test_export_excel()
    
    # 7. Test reset functionality
    tester.test_reset_players()
    
    # 8. Verify reset worked - should be empty again
    tester.test_get_empty_players()
    
    # Print final results
    print(f"\n" + "=" * 50)
    print(f"📊 Final Test Results:")
    print(f"   Tests Run: {tester.tests_run}")
    print(f"   Tests Passed: {tester.tests_passed}")
    print(f"   Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Print failed tests
    failed_tests = [result for result in tester.test_results if not result["success"]]
    if failed_tests:
        print(f"\n❌ Failed Tests:")
        for result in failed_tests:
            print(f"   - {result['test']}")
            if "error" in result:
                print(f"     Error: {result['error']}")
            elif "actual_status" in result:
                print(f"     Expected: {result['expected_status']}, Got: {result['actual_status']}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())