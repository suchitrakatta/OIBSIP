function convertTemperature(){
    let temperature=document.getElementById("temperature").value;
    let conversion=document.getElementById("conversion").value;
    let result;
    if(temperature === ""){
        document.getElementById("result").innerHTML="please enter a temperature";
        return;
    }
    temperature=Number(temperature);
    if(conversion === "celsius"){
        result=(temperature *9/5)+32;
        result=result.toFixed(2)+ "Fahrenheit";
    }
    else if(conversion ==="fahrenheit"){
        result=(temperature-32)*5/9;
        result=result.toFixed(2)+ "Celsius";
    }
    else if(conversion ==="kelvin"){
        result=temperature+273.15;
        result=result.toFixed(2)+ "Kelvin";
    }
    document.getElementById("result").innerHTML=result;
}