

//getting elements from html file

const inputValue = document.getElementById('input-measure'); //input value

const outputValue = document.getElementById('output-value'); // output value

const inputUnit = document.getElementById('input-unit-of-measure'); // unit user wants to convert from

const outputUnit = document.getElementById('output-unit-of-measure'); // unit user wants to convert to

const convertBtn = document.getElementById('convertBtn'); // conversion button.




//Function to Convert from pixel to rem

function convertFromPxtoRem(){

    let userInput = parseFloat(inputValue.value)

    const convertedValueFromPxtoRem =userInput*0.0625;

    console.log(convertedValueFromPxtoRem)

    outputValue.value = convertedValueFromPxtoRem.toFixed(3)
    

    return  convertedValueFromPxtoRem

}





// Function to convert from rem to pixel

function convertFromRemtoPx(){
    let userinput = parseFloat(inputValue.value)

    const convertedValueFromRemtoPx = userinput/0.0625

    console.log(convertedValueFromRemtoPx)

    outputValue.value = convertedValueFromRemtoPx.toFixed(3)

    return convertedValueFromRemtoPx.toFixed(3)
}


// Function to convert from pixel to em

function convertFromPixeltoEm(){
    let userInput = parseFloat(inputValue.value)
    const convertedValueFromPxtoEm = userInput/16
    console.log(convertedValueFromPxtoEm)

    outputValue.value = convertedValueFromPxtoEm.toFixed(3)
    
}


// Function to convert from em to pixel

function convertFromEmtoPixel(){
    let userInput = parseFloat(inputValue.value)
    const convertedValueFromEmtoPx = userInput*16
    console.log(convertedValueFromEmtoPx)

    outputValue.value = convertedValueFromEmtoPx.toFixed(3)
    
}



//convert button function

convertBtn.addEventListener('click', function convert(event){
    event.preventDefault()

    if(inputUnit.value === 'px'&& outputUnit.value === 'rem'){
        convertFromPxtoRem()

    } else if(inputUnit.value ===  outputUnit.value ){
        outputValue.value = inputValue.value

        
    } else if(inputUnit.value ==='px' && outputUnit.value === 'em'){
        convertFromPixeltoEm()

    }else if(inputUnit.value === 'em' && outputUnit.value ==='px'){
        convertFromEmtoPixel()
    
    } else if ( inputUnit.value === 'rem' && outputUnit.value === 'px'

        
    ){
        convertFromRemtoPx()
    }

    else{
        alert('This is an unsupported convention type.')
    }

    
    

    
    
})

 







