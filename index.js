let btn = document.querySelector('#btn');


btn.addEventListener("click", function(){
    let messageInput = document.getElementById('messageinput').value;
    let messageContainer = document.getElementById('messagecontainer');

    let newElement = document.createElement('p');
    newElement.textContent = messageInput;
    messageContainer.append(newElement);

    if(messageContainer.children.length > 10){
        messageContainer.firstElementChild.remove();
    }


    document.getElementById('messageinput').value = "";


});

let messageInputElement = document.getElementById('messageinput');

messageInputElement.addEventListener('keydown', function(event){
       if(event.key === "Enter"){
        event.preventDefault();   // Prevent default form submission / newline
        btn.click();    // Trigger the same button click logic
       }
});

