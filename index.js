function validateForm(){
    let buyer = document.forms["checkout-form"]["buyer"].value;
    document.forms["checkout-form"]["buyer"].value = buyer.trim();
    if (buyer.trim() === ""){
        return false;
    }
    return true;
}