/* FILE UPLOAD */

const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

fileInput.addEventListener("change", function () {
    fileList.innerHTML = "";

    for (let file of this.files) {
        const div = document.createElement("div");

        div.className = "file";

        div.innerHTML = `
            <div class="file-name">
                📄 ${file.name}
            </div>

            <span class="check">
                ✓
            </span>
        `;

        fileList.appendChild(div);
    }
});


/* WORKFLOW */

function activateStep(number) {

    for (let i = 1; i <= 7; i++) {

        const step = document.getElementById("step" + i);

        if (i < number) {

            step.classList.remove("active");
            step.classList.add("completed");

            step.querySelector(".step-circle").innerHTML = "✓";
        }

        else if (i === number) {

            step.classList.add("active");
        }

        else {

            step.classList.remove("active");
            step.classList.remove("completed");

            step.querySelector(".step-circle").innerHTML = i;
        }
    }
}


/* MAIN ANALYSIS */

function startAnalysis() {

    const processing =
        document.getElementById("processingText");

    processing.innerHTML = "Processing...";

    activateStep(2);

    setTimeout(function () {

        processing.innerHTML = "OCR extracting...";
        activateStep(3);

    }, 1000);


    setTimeout(function () {

        processing.innerHTML = "AI extracting facts...";
        activateStep(4);

    }, 2000);


    setTimeout(function () {

        processing.innerHTML = "Reconciling...";
        activateStep(5);

    }, 3000);


    setTimeout(function () {

        processing.innerHTML = "Risk detected";

        activateStep(6);

        document.getElementById("analysisBox")
            .style.display = "block";

    }, 4000);


    setTimeout(function () {

        processing.innerHTML = "Review Required";

    }, 4500);
}


/* GENERATE ACCEPTANCE PACK */

function generatePack() {

    const pack =
        document.getElementById("acceptancePack");

    const button =
        document.getElementById("packButton");

    const approval =
        document.getElementById("approveButton");

    pack.style.display = "block";

    button.innerHTML =
        "✓ Acceptance Pack Generated";

    button.disabled = true;

    approval.style.display = "block";

    activateStep(7);
}


/* APPROVAL MODAL */

function openApproval() {

    document.getElementById("approvalModal")
        .style.display = "flex";
}


function closeApproval() {

    document.getElementById("approvalModal")
        .style.display = "none";
}


/* APPROVE MESSAGE */

function approveMessage() {

    const processing =
        document.getElementById("processingText");

    processing.innerHTML =
        "✓ Clarification Approved";

    processing.style.color =
        "#198754";

    closeApproval();

    alert(
        "Clarification approved successfully!\n\n" +
        "The message is ready to be sent to the buyer."
    );
}
