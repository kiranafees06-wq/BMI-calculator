function calculateBMI(){
    let age = document.getElementById("ageInput").value;
    let weight = document.getElementById("weightInput").value;
    let height = document.getElementById("heightInput").value;
    let result = document.getElementById("result");

    if(age === "" || weight === "" || height === ""){
        result.innerHTML = "Please fill in all fields.";
        return;
    }

    let bmi = weight / (height*height);

    result.innerHTML = `Your BMI is: ${bmi.toFixed(2)}`;

}

function convertCMToM(){
    let cmInput = document.getElementById("cmInput").value;
    let calculate = document.getElementById("inchResult");

    calculate.innerHTML =  cmInput / 100 ;
}

function convertInchToM(){
        let inchInput = document.getElementById("inchInput").value;
         let calculate = document.getElementById("inchResult");

        calculate.innerHTML = inchInput * 0.0254
    }
