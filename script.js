let items = [];

const table = document.getElementById("estimateTable");

// Elements
const entryMode = document.getElementById("entryMode");
const heightBox = document.getElementById("heightBox");
const widthBox = document.getElementById("widthBox");
const amountBox = document.getElementById("amountBox");
const multiplierBox = document.getElementById("multiplierBox");
const qtyBox = document.getElementById("qtyBox");

const furnitureSelect = document.getElementById("furniture");
const customFurnitureBox = document.getElementById("customFurnitureBox");

// =========================
// SHOW / HIDE FIELDS
// =========================

function toggleFields() {

    const mode = entryMode.value;

    heightBox.style.display = "none";
    widthBox.style.display = "none";
    amountBox.style.display = "none";
    multiplierBox.style.display = "none";
    qtyBox.style.display = "none";

    furnitureSelect.parentElement.style.display = "block";
    customFurnitureBox.style.display = "none";

    if (mode === "calculation") {

        furnitureSelect.parentElement.style.display = "block";
        customFurnitureBox.style.display = "none";

        heightBox.style.display = "block";
        widthBox.style.display = "block";
        
    }

    else if (mode === "fixed") {

        furnitureSelect.parentElement.style.display = "none";
        customFurnitureBox.style.display = "block";

        amountBox.style.display = "block";
    }

    else if (mode === "multiplier") {

        furnitureSelect.parentElement.style.display = "none";
        customFurnitureBox.style.display = "block";

        amountBox.style.display = "block";
        qtyBox.style.display = "block";
        
    }
}

    entryMode.addEventListener("change", toggleFields);
    toggleFields();


// =========================
// UPDATE TABLE
// =========================

function updateTable() {

    table.innerHTML = "";

    let totalArea = 0;
    let grandTotal = 0;

    items.forEach((item, index) => {

        if (typeof item.area === "number") {
            totalArea += item.area;
        }
        grandTotal += item.amount;

        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.furniture}</td>
            <td>${item.size}</td>
            <td>${item.area > 0 ? item.area.toFixed(2) : "-"}</td>
            <td>${item.rate !== "-" && item.rate > 0 ? "₹" + item.rate : "-"}</td>
            <td>${item.qty}</td>
            <td>₹${item.amount.toFixed(2)}</td>
            <td>
                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteItem(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("totalArea").innerText =
        totalArea.toFixed(2) + " Sq.Ft";

    document.getElementById("grandTotal").innerText =
        "₹" + grandTotal.toFixed(2);

    const upad =
    parseFloat(document.getElementById("upad").value) || 0;

const finalTotal = grandTotal - upad;

document.getElementById("finalTotal").innerText =
    "₹" + finalTotal.toFixed(2);

}

// =========================
// DELETE ITEM
// =========================

function deleteItem(index) {

    if (confirm("Delete this item?")) {

        items.splice(index, 1);

        updateTable();
    }
}

// =========================
// ADD ITEM
// =========================

    document
    .getElementById("addItemBtn")
    .addEventListener("click", function () {

    const mode =
        document.getElementById("entryMode").value;

    let furniture = "";

    if (mode === "calculation") {

        furniture =
            document.getElementById("furniture").value;

    } else {

        furniture =
            document.getElementById("customFurniture").value;
    }

    const rate =
        parseFloat(document.getElementById("rate").value) || 0;

    const height =
        parseFloat(document.getElementById("height").value) || 0;

    const width =
        parseFloat(document.getElementById("width").value) || 0;

    const qty =
        parseInt(document.getElementById("qty").value) || 1;

    const fixedAmount =
        parseFloat(document.getElementById("fixedAmount").value) || 0;

    const multiplier =
        parseInt(document.getElementById("multiplier").value) || 1;

    if (furniture === "") {

        alert("Enter Furniture Name");

        return;
    }

    let area = 0;
    let amount = 0;
    let size = "-";
    let itemRate = 0;
    let itemQty = qty;

    // =====================
    // CALCULATION
    // =====================

    if (mode === "calculation") {

        if (
            height <= 0 ||
            width <= 0 ||
            rate <= 0
        ) {

            alert("Enter Height, Width and Rate");

            return;
        }

        area = height * width * qty;

        amount = area * rate;

        itemRate = rate;

        size = `${height} × ${width}`;
    }

    // =====================
    // DIRECT AMOUNT
    // =====================

    else if (mode === "fixed") {

        if (fixedAmount <= 0) {

            alert("Enter Amount");

            return;
        }

        amount = fixedAmount;

        itemQty = "-";

        itemRate = "-";

        area = 0;

        size = "-";
    }

    // =====================
    // MULTIPLIER
    // =====================

    else if (mode === "multiplier") {

        if (fixedAmount <= 0) {

            alert("Enter Amount");

            return;
        }

        amount = fixedAmount * qty;

        area = 0;

        size = "-";

        itemRate = fixedAmount;

        itemQty = qty;
    }

    items.push({

        furniture,
        size,
        area,
        rate: itemRate,
        qty: itemQty,
        amount

    });

    updateTable();

// Reset All Fields

// Reset All Fields

document.getElementById("furniture").selectedIndex = 0;
document.getElementById("customFurniture").value = "";

document.getElementById("height").value = "";
document.getElementById("width").value = "";

document.getElementById("fixedAmount").value = "";

document.getElementById("multiplier").value = "1";
document.getElementById("qty").value = "1";

// Entry Mode reset
document.getElementById("entryMode").value = "calculation";
toggleFields();
});

async function downloadEstimatePDF() {

    const customer =
        document.getElementById("customerName").value || "-";

    const upad =
        parseFloat(document.getElementById("upad").value) || 0;

    document.getElementById("pdfCustomer").innerHTML =
        "<b>Customer :</b> " + customer;

    document.getElementById("pdfDate").innerHTML =
        "<b>Date :</b> " +
        new Date().toLocaleDateString("en-GB");

    let total = 0;

    let html = `
    <tr>
        <th>No</th>
        <th>Furniture</th>
        <th>Size</th>
        <th>Area</th>
        <th>Rate</th>
        <th>Qty</th>
        <th>Amount</th>
    </tr>
    `;

    items.forEach((item, index) => {

        total += item.amount;

        html += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.furniture}</td>
            <td>${item.size}</td>
            <td>${item.area > 0 ? item.area : "-"}</td>
            <td>${item.rate}</td>
            <td>${item.qty}</td>
            <td>₹${item.amount.toFixed(2)}</td>
        </tr>
        `;

    });

    document.getElementById("pdfTable").innerHTML = html;

    const finalTotal = total - upad;

    document.getElementById("pdfTotal").innerHTML = `
        <div style="text-align:right;font-size:18px;margin-top:20px;">
            <p><strong>ટોટલ  :</strong> ₹ ${total.toFixed(2)}</p>
            <p><strong>ઉપાડ  (-) :</strong> ₹ ${upad.toFixed(2)}</p>
            <hr>
            <h3><strong>ફાઈનલ ટોટલ :</strong> ₹ ${finalTotal.toFixed(2)}</h3>
        </div>
    `;

    const pdfDiv = document.getElementById("pdfContent");

    pdfDiv.style.display = "block";

    const canvas = await html2canvas(pdfDiv, {
        scale: 2
    });

    pdfDiv.style.display = "none";

    const img = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = 190;
    const pageHeight = canvas.height * pageWidth / canvas.width;

    pdf.addImage(img, "PNG", 10, 10, pageWidth, pageHeight);

    pdf.save(`Estimate_${customer}.pdf`);

}