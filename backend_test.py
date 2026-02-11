import requests
import sys
from datetime import datetime

class PortfolioAPITester:
    def __init__(self, base_url="http://localhost:8001"):
        self.base_url = base_url
        self.external_url = "https://sonic-portfolio-11.stage-preview.emergentagent.com"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {response_data}")
                except:
                    print(f"Response: {response.text[:200]}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text[:200]}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "endpoint": endpoint
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e),
                "endpoint": endpoint
            })
            return False, {}

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )

    def test_contact_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@example.com",
            "message": "This is a test message from automated testing."
        }
        
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "api/contact",
            200,
            data=test_data
        )

    def test_get_contacts(self):
        """Test getting contacts (if endpoint exists)"""
        return self.run_test(
            "Get Contacts",
            "GET",
            "api/contacts",
            200
        )

def main():
    print("🚀 Starting Portfolio API Testing...")
    print("=" * 50)
    
    # Setup
    tester = PortfolioAPITester()
    
    # Test both local and external URLs
    print(f"\n🔧 Testing Backend locally: {tester.base_url}")
    print(f"🌐 External URL should be: {tester.external_url}")

    # Run tests
    print("\n📋 Running Backend API Tests:")
    
    # Test 1: Health Check
    health_success, _ = tester.test_health_check()
    
    # Test 2: Contact Form Submission
    contact_success, _ = tester.test_contact_submission()
    
    # Test 3: Get Contacts
    get_contacts_success, _ = tester.test_get_contacts()
    
    # Test external URL accessibility
    print(f"\n🌐 Testing External URL Access...")
    try:
        response = requests.get(f"{tester.external_url}/api/health", timeout=10)
        if response.status_code == 200:
            print("✅ External URL is accessible")
        else:
            print(f"⚠️  External URL returns {response.status_code} - may need ingress configuration")
    except Exception as e:
        print(f"❌ External URL not accessible: {str(e)}")

    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failed in tester.failed_tests:
            if 'error' in failed:
                error_msg = failed['error']
            else:
                error_msg = f"Status {failed.get('actual')} (expected {failed.get('expected')})"
            print(f"  - {failed['test']}: {error_msg}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    if success_rate >= 80:
        print("✅ Backend APIs are working well!")
        return 0
    else:
        print("⚠️  Backend has issues that need attention")
        return 1

if __name__ == "__main__":
    sys.exit(main())