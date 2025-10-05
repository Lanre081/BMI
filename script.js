console.log ("Did you want to check your body max index");
function button () {
   let  personName = document.getElementById("name").value;
   let  weight = parseFloat(document.getElementById("weight").value);
   let  height = parseFloat(document.getElementById("height").value);

   console.log("person name", personName);
   console.log("weight (kg)", weight);
   console.log("height (m)", height);

   //Arithmetic operation

   let heightSquared =  height * height;
   console.log( "heightSquared:",heightSquared);

   let bmi = weight/heightSquared;
   console.log("bmi",bmi.toFixed(2));

   // comparison operations

   let isUnderweight = bmi < 18.5;
   console.log("Underweight", isUnderweight);
   let isNormalWeight = bmi >= 18.5 && bmi < 25;
   console.log("Normalweight", isNormalWeight);
   let isOverweight = bmi >= 25;
   console.log("Overweight", isOverweight);

   let isHighRisk = bmi >= 25 && weight > 90;
   console.log("HighRisk", isHighRisk);


   document.getElementById("result").innerHTML = `Patient: ${personName} <br>  BMI is: ${bmi.toFixed(2)}`;
}