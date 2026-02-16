document.addEventListener('DOMContentLoaded', function() {
    
    const dynamicText = document.getElementById('dynamicText');
    if(dynamicText){
        dynamicText.textContent = new Date().getFullYear();
    }

    
    const jsOutput = document.getElementById('jsOutput');
    if(jsOutput){
        jsOutput.innerHTML = ''; 
    }

    
});
