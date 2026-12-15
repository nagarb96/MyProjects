        let dob = document.getElementById("dob");
        let calcAgeBtn = document.getElementById("calcAgeBtn");
        let ageResult = document.getElementById("ageResult");

        calcAgeBtn.addEventListener("click", () => {
            let dobValue = new Date(dob.value);
            let today = new Date();

            let years = today.getFullYear() - dobValue.getFullYear();  // today = 2026, dob = 1996  = 2026-1996=30
            let months = today.getMonth() - dobValue.getMonth();       // currentMonth = November 11, dob month june 6 = 11-6 = 5
            let days = today.getDate() - dobValue.getDate();           // current day is 12, dob is 1 = 12-1 = 11                 

            if(months < 0) {
                years--;
                months += 12;
            }
            if(days < 0) {
                months--;
                let previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
                days += previousMonth.getDate();
            }
            ageResult.innerText = `Your Age : ${years} Years, ${months} Months, ${days} Days`;
        });