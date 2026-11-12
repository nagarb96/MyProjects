        let dob = document.getElementById("dob");
        let calcAgeBtn = document.getElementById("calcAgeBtn");
        let ageResult = document.getElementById("ageResult");

        calcAgeBtn.addEventListener("click", () => {
            let dobValue = new Date(dob.value);
            let today = new Date();

            let years = today.getFullYear() - dobValue.getFullYear();
            let months = today.getMonth() - dobValue.getMonth();
            let days = today.getDate() - dobValue.getDate();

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