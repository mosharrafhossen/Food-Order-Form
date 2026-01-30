const whatsappBtn = document.getElementById("whatsappBtn");
const emailBtn = document.getElementById("emailBtn");
const msgBox = document.getElementById("msg");

/* Generate Order ID */
function generateOrderId() {
    const now = new Date();
    const date = now.getFullYear().toString() +
        String(now.getMonth() + 1).padStart(2, "0") +
        String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `FE-${date}-${rand}`;
}

/* Get form data SAFELY */
function getFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        email: document.getElementById("email").value.trim(),
        address: document.getElementById("address").value.trim(),
        food: document.getElementById("food").value,
        quantity: document.getElementById("quantity").value
    };
}

/* Validation */
function validate(data) {
    return Object.values(data).every(v => v !== "");
}

/* Success message */
function showSuccess(data, orderId) {
    msgBox.className = "success";
    msgBox.style.display = "block";
    msgBox.innerHTML = `
        <h3>✅ Order Confirmed</h3>
        <p>
            <strong>Order ID:</strong> ${orderId}<br><br>
            Dear <strong>${data.name}</strong>,<br>
            Your order for <strong>${data.food}</strong>
            (Quantity: ${data.quantity}) has been received.<br><br>
            📞 We will contact you shortly.<br><br>
            <strong>Food Express Team</strong>
        </p>
    `;
}

/* WhatsApp Button */
whatsappBtn.addEventListener("click", () => {
    const d = getFormData();
    if (!validate(d)) {
        alert("Please fill all fields");
        return;
    }

    const orderId = generateOrderId();

    const message = `Hello Food Express Team,

Order ID: ${orderId}

Name: ${d.name}
Mobile: ${d.mobile}
Email: ${d.email}
Address: ${d.address}

Food Item: ${d.food}
Quantity: ${d.quantity}

Please confirm my order.
Thank you.`;

    
    const url = `https://wa.me/8801601530571?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");



    showSuccess(d, orderId);
});

/* Email Button */
emailBtn.addEventListener("click", () => {
    const d = getFormData();
    if (!validate(d)) {
        alert("Please fill all fields");
        return;
    }

    const orderId = generateOrderId();

    const subject = `Food Order Confirmation (${orderId})`;
    const body = `Dear Food Express Team,

Order ID: ${orderId}

Name: ${d.name}
Mobile: ${d.mobile}
Email: ${d.email}
Delivery Address: ${d.address}

Food Item: ${d.food}
Quantity: ${d.quantity}

Kindly confirm my order.

Best regards,
${d.name}`;

        window.location.href =
    `mailto:mosharrafhossen090@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;


    showSuccess(d, orderId);
});
