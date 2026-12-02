const messageBox = document.querySelector('#messageBox')
const messageButton = document.querySelector('#messageButton')
//console.log(messageBox.textContent, messageButton)

window.addEventListener('DOMContentLoaded', uzikBetoltese)
messageButton.addEventListener('click', ujUzenet)

function ujUzenet() {
    //console.log('ráklikkeltél a gombra')
    const veletlen = Math.floor(Math.random() * messages.length)
    //console.log(veletlen)
    messageBox.textContent = messages[veletlen]
}

async function uzikBetoltese() {
    //console.log('ez egy aszinkron függvény')
    try {
        const res = await fetch('./uzik.csv')
        //console.log(res)
        const messages = await res.text()
        console.log(typeof(messages))
        console.log(messages)
        
        
    } catch (error) {
        console.log(err)
    }
}