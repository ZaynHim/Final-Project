const tableBody = document.getElementById("explorersTableBody")
const emptyMessage = document.getElementById("emptyMessage")
const explorerCount = document.getElementById("explorerCount")
const alertBox = document.getElementById("alertBox")
const formTitle = document.getElementById("formTitle")
const saveBtn = document.getElementById("saveBtn")
const cancelBtn = document.getElementById("cancelBtn")

const nameInput = document.getElementById("explorerName")
const emailInput = document.getElementById("explorerEmail")
const tripInput = document.getElementById("explorerTrip")
const dateInput = document.getElementById("explorerDate")
const groupInput = document.getElementById("explorerGroup")
const levelInput = document.getElementById("explorerLevel")

const sendBtn = document.getElementById("sendBtn")
const contactAlert = document.getElementById("contactAlert")
const contactName = document.getElementById("contactName")
const contactEmail = document.getElementById("contactEmail")
const contactSubject = document.getElementById("contactSubject")
const contactMessage = document.getElementById("contactMessage")

let editIndex = -1
let bookings = JSON.parse(localStorage.getItem("frogquest_bookings"))

if (bookings === null){
    bookings = [
        {name:"Zayn", email:"zayn@gmail.com", trip:"Night Pond Walk", date:"2026-12-04", group:1, level:"Expert"},
        {name:"Sewar", email:"sewar@gmail.com", trip:"Wetland Day Trip", date:"2026-12-05", group:3, level:"Beginner"},
        {name:"Raneem", email:"raneem@gmail.com", trip:"Azraq Oasis Expedition", date:"2026-12-12", group:2, level:"Intermediate"}
    ]
    localStorage.setItem("frogquest_bookings", JSON.stringify(bookings))
}

const showMessage = (box, text, color) => {
    box.innerHTML = `<div class="alert alert-${color}">${text}</div>`
}

const checkEmail = (email) => {
    let at = false
    let dot = false
    for (let i=0; i < email.length; i++){
        if (email[i] === "@"){
            at = true
        }
        else if (email[i] === "."){
            dot = true
        }
    }
    if (at === true && dot === true){
        return true
    }
    else{
        return false
    }
}

function clearForm(){
    nameInput.value = ""
    emailInput.value = ""
    tripInput.value = ""
    dateInput.value = ""
    groupInput.value = ""
    levelInput.value = ""
    editIndex = -1
    formTitle.textContent = "New Booking"
    saveBtn.textContent = "Save Booking"
    cancelBtn.classList.add("d-none")
}

function showBookings(){
    tableBody.innerHTML = ""
    explorerCount.textContent = `${bookings.length} explorers`

    if (bookings.length === 0){
        emptyMessage.classList.remove("d-none")
    }
    else{
        emptyMessage.classList.add("d-none")
    }

    for (let i=0; i < bookings.length; i++){
        const tr = document.createElement("tr")
        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${bookings[i].name}</td>
            <td>${bookings[i].email}</td>
            <td><span class="badge bg-moss">${bookings[i].trip}</span></td>
            <td>${bookings[i].date}</td>
            <td>${bookings[i].group}</td>
            <td>${bookings[i].level}</td>
        `

        const td = document.createElement("td")

        const editBtn = document.createElement("button")
        editBtn.textContent = "Edit"
        editBtn.className = "btn btn-sm btn-outline-success me-1"

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"
        deleteBtn.className = "btn btn-sm btn-outline-danger"

        editBtn.addEventListener("click", () => {
            editIndex = i
            nameInput.value = bookings[i].name
            emailInput.value = bookings[i].email
            tripInput.value = bookings[i].trip
            dateInput.value = bookings[i].date
            groupInput.value = bookings[i].group
            levelInput.value = bookings[i].level
            formTitle.textContent = "Edit Booking"
            saveBtn.textContent = "Save Changes"
            cancelBtn.classList.remove("d-none")
        })

        deleteBtn.addEventListener("click", () => {
            let newBookings = []
            for (let j=0; j < bookings.length; j++){
                if (j === i){
                    continue
                }
                newBookings = [...newBookings, bookings[j]]
            }
            bookings = newBookings
            localStorage.setItem("frogquest_bookings", JSON.stringify(bookings))
            clearForm()
            showBookings()
            showMessage(alertBox, "Booking cancelled", "warning")
        })

        td.appendChild(editBtn)
        td.appendChild(deleteBtn)
        tr.appendChild(td)
        tableBody.appendChild(tr)
    }
}

if (saveBtn !== null){
    showBookings()

    saveBtn.addEventListener("click", () => {
        const name = nameInput.value
        const email = emailInput.value
        const trip = tripInput.value
        const date = dateInput.value
        const group = groupInput.value
        const level = levelInput.value

        if (!name || !email || !trip || !date || !group || !level){
            showMessage(alertBox, "Please fill in all the fields", "danger")
            return
        }
        if (name.length < 3){
            showMessage(alertBox, "Name must be at least 3 characters", "danger")
            return
        }
        if (checkEmail(email) === false){
            showMessage(alertBox, "That email doesn't look right", "danger")
            return
        }
        if (group < 1 || group > 10){
            showMessage(alertBox, "Group size has to be between 1 and 10 people", "danger")
            return
        }

        const booking = {
            name:name,
            email:email,
            trip:trip,
            date:date,
            group:group,
            level:level
        }

        if (editIndex === -1){
            bookings = [...bookings, booking]
            showMessage(alertBox, `You're booked, ${name}. See you at the pond!`, "success")
        }
        else{
            bookings[editIndex] = booking
            showMessage(alertBox, "Booking updated", "success")
        }

        localStorage.setItem("frogquest_bookings", JSON.stringify(bookings))
        clearForm()
        showBookings()
    })

    cancelBtn.addEventListener("click", () => {
        clearForm()
    })
}

if (sendBtn !== null){
    sendBtn.addEventListener("click", () => {
        const name = contactName.value
        const email = contactEmail.value
        const subject = contactSubject.value
        const message = contactMessage.value

        if (!name || !email || !subject || !message){
            showMessage(contactAlert, "Please fill in all the fields", "danger")
            return
        }
        if (checkEmail(email) === false){
            showMessage(contactAlert, "That email doesn't look right", "danger")
            return
        }
        if (message.length < 10){
            showMessage(contactAlert, "Your message is too short, write at least 10 characters", "danger")
            return
        }

        let messages = JSON.parse(localStorage.getItem("frogquest_messages"))
        if (messages === null){
            messages = []
        }

        const newMessage = {
            name:name,
            email:email,
            subject:subject,
            message:message
        }
        messages = [...messages, newMessage]
        localStorage.setItem("frogquest_messages", JSON.stringify(messages))

        showMessage(contactAlert, `Thanks ${name}, got it. I'll get back to you soon`, "success")
        contactName.value = ""
        contactEmail.value = ""
        contactSubject.value = ""
        contactMessage.value = ""
    })
}