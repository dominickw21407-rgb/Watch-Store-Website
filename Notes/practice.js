let contactList = [{
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
}, {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
}, {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
}];
let index = 0;
/* showContact: the function should take two arguments; the first is the 
list of contacts, and the second is the index number of the contact to 
display; inside the function, check if the correct arguments are passed, 
that is, if the contacts are an array (use the instanceofArray construction 
for this); 

//The Answer:
/**
 * Displays a specific contact from the list based on index.
 */
let showContact = (contactList, index) => {
    // Check if contactList is an array and index is a number
    if (contactList instanceof Array){
        console.log(contactList[index]);
    }else{
        console.log("The Argument is not in the array");
    }
};
showContact(contactlist, index);


// create a function statement
function showAllContacts(contactlist){
    //check if the param is an array
    if(contactList instanceof Array){
        //go through contacts and log each contact
        for(let element of contactList){
            console.log(element);
        }
    } else{
        console.log("What you passed to this function is not an Array")
    }
};

// add a new contact to contacts
function addNewContacts(contactList, name, phone, email){
    //add an object to contactList
    //create that new object
    let newContact = {
        //keys need to match the contactList keys
        name: name,
        phone: phone,
        email: email
    };
    //add newContact to contactList
    contactList.push(newContact)
};