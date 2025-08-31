
        // Simulated user data (replace with actual backend data)
        const users = {
            "john": {
                name: "John Doe",
                email: "johndoe@example.com",
                phone: "+123 456 7890",
                aadhaar: "XXXX-XXXX-XXXX",
                dob: "January 1, 1990",
                gender: "Male"
            },
            "pratik": {
                name: "Pratik Sharma",
                email: "pratik@example.com",
                phone: "+987 654 3210",
                aadhaar: "YYYY-YYYY-YYYY",
                dob: "March 15, 1985",
                gender: "Male"
            }
        };

        // Simulate login
        let currentUser = "pratik"; // Change this to "john" or "pratik" to test
        function loadUserProfile() {
            const user = users[currentUser];
            if (!user) {
                alert("User not found!");
                return;
            }

            document.getElementById('userName').textContent = user.name;
            document.getElementById('userEmail').textContent = user.email;
            document.getElementById('userPhone').textContent = user.phone;
            document.getElementById('userAadhaar').textContent = user.aadhaar;
            document.getElementById('userDOB').textContent = user.dob;
            document.getElementById('userGender').textContent = user.gender;

            // Update profile photo (optional)
            // document.getElementById('profilePhoto').src = `https://via.placeholder.com/100?text=${encodeURIComponent(user.name.split(' ')[0])}`;
        }

        // Logout function
        function logout() {
            alert("Logged out successfully!");
            window.location.reload();
        }

        // Add Allergy Functionality
        document.getElementById('addAllergyBtn').addEventListener('click', () => {
            const allergyName = document.getElementById('allergyInput').value.trim();
            const fileInput = document.getElementById('allergyFile');
            const fileName = fileInput.files[0]?.name || "No Document";

            if (!allergyName) {
                alert("Please enter an allergy.");
                return;
            }

            const allergiesList = document.getElementById('allergiesList');
            const newAllergy = document.createElement('div');
            newAllergy.className = 'allergy-item';
            newAllergy.innerHTML = `
                <p><strong>${allergyName}</strong></p>
                <div>
                    <a href="#" class="btn btn-sm btn-primary me-2">${fileName ? `View Document (${fileName})` : "No Document"}</a>
                    <button class="btn btn-sm btn-danger" onclick="this.parentElement.parentElement.remove();">Remove</button>
                </div>
            `;
            allergiesList.appendChild(newAllergy);

            // Clear inputs
            document.getElementById('allergyInput').value = '';
            fileInput.value = '';
        });

        // Filter functionality
        document.getElementById('applyFilter').addEventListener('click', () => {
            const selectedMonth = document.getElementById('monthFilter').value;
            const selectedYear = document.getElementById('yearFilter').value;

            const records = document.querySelectorAll('#healthRecordsList .record-item');
            records.forEach(record => {
                const dateText = record.querySelector('p').textContent;
                const recordDate = new Date(dateText.split(':')[1].trim());
                const recordMonth = recordDate.toLocaleString('default', { month: 'long' });
                const recordYear = recordDate.getFullYear();

                if (
                    (!selectedMonth || recordMonth === selectedMonth) &&
                    (!selectedYear || recordYear == selectedYear)
                ) {
                    record.style.display = 'block';
                } else {
                    record.style.display = 'none';
                }
            });
        });

        // Load user profile on page load
        // window.onload = loadUserProfile;

