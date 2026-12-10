const form = document.querySelector('form')
// this usecase will give empty value
// const height = parseInt(document.querySelector('#Height').value)

form.addEventListener('submit', function(e){
    e.preventDefault()   /*used to prevent form to get on server*/
    const height = parseInt(document.querySelector('#Height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector('#result')
    const warning = document.querySelector('#warning')

    if(height <= 0 || isNaN(height)){
        result.innerHTML="Please give a valid height";
        warning.innerHTML="";
    }
    else if(weight<=0 || isNaN(weight)){
        result.innerHTML="Please give a valid weight";
        warning.innerHTML="";
    }
    else{
        
        //showing result
        const bmi = (weight/ ((height*height)/10000)).toFixed(2);
        result.innerHTML = `<span>${bmi}</span>`;
        if (bmi < 18.6){
            warning.innerHTML = "YOU ARE UNDER WEIGHT"
        }
        else if (bmi > 24.9){
            warning.innerHTML = "YOU ARE OVER WEIGHT"
        }
        else {
            warning.innerHTML = "YOU ARE IN NORMAL WEIGHT RANGE...!!!"
        }
    }

   
});