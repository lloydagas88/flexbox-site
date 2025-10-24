function clearForm()
{
    if(myform.elements.value=="" && form.elements.hasattribute('required'))
        alert("Please fill all required fields")
    else
    document.getElementById("myForm").reset();
    console.log("form reset");
    alert("Submission Complete");
}