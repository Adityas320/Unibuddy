// =========================
// API URL
// =========================

const API_URL = "http://localhost:8080/exchange";

// =========================
// LOAD REQUESTS ON PAGE LOAD
// =========================

window.onload = function () {

    loadRequests();
};

// =========================
// PUBLISH REQUEST
// =========================

function publishRequest() {

    const requesterName =
        document.getElementById(
            "requesterName"
        ).value;

    const requesterPhone =
        document.getElementById(
            "requesterPhone"
        ).value;

    const skillOffered =
        document.getElementById(
            "skillOffered"
        ).value;

    const skillWanted =
        document.getElementById(
            "skillWanted"
        ).value;

    const description =
        document.getElementById(
            "description"
        ).value;

    // =========================
    // VALIDATION
    // =========================

    if (
        !requesterName ||
        !requesterPhone ||
        !skillOffered ||
        !skillWanted ||
        !description
    ) {

        alert("Please fill all fields");

        return;
    }
    localStorage.setItem(
    "currentUser",
    requesterName
);

    // =========================
    // REQUEST OBJECT
    // =========================

    const requestData = {

        requesterName,
        requesterPhone,
        skillOffered,
        skillWanted,
        description
    };

    // =========================
    // API CALL
    // =========================

    const token =
    localStorage.getItem("token");

fetch(API_URL, {

    method: "POST",

    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    },

    body: JSON.stringify(requestData)
})

    .then(response => response.json())

    .then(data => {

        alert("Request Published ✅");

        clearForm();

        loadRequests();
    })

    .catch(error => {

        console.error(error);

        alert("Something went wrong");
    });
}

// =========================
// LOAD ALL REQUESTS
// =========================

function loadRequests() {

    const token =
    localStorage.getItem("token");

fetch(API_URL, {

    headers: {
        "Authorization": "Bearer " + token
    }

})

    .then(response => response.json())

    .then(data => {

        displayRequests(data);
    })

    .catch(error => {

        console.error(error);
    });
}

// =========================
// DISPLAY REQUESTS
// =========================

function displayRequests(requests) {

    const container =
        document.getElementById(
            "requestsContainer"
        );

    const successContainer =
        document.getElementById(
            "successfulContainer"
        );

    container.innerHTML = "";

    successContainer.innerHTML = "";

    // =========================
    // EMPTY STATE
    // =========================

    if (requests.length === 0) {

        container.innerHTML = `
            <p class="empty">
                No requests yet
            </p>
        `;

        return;
    }

    // =========================
    // LOOP REQUESTS
    // =========================

    requests.forEach(request => {
        const currentUser =
    localStorage.getItem(
        "currentUser"
    );

        // =========================
        // SUCCESSFUL EXCHANGES
        // =========================

        if (request.status === "ACCEPTED") {

            successContainer.innerHTML += `

                <div class="success-card">

                    <h3>
                        🏆 Successful Exchange
                    </h3>

                    <p>
                        <strong>
                            ${request.requesterName}
                        </strong>

                        ↔

                        <strong>
                            ${request.interestedUserName}
                        </strong>
                    </p>

                    <p>
                        ${request.skillOffered}

                        ⇄

                        ${request.skillWanted}
                    </p>

                </div>
            `;

            return;
        }

        // =========================
        // PUBLISHED REQUESTS
        // =========================

        container.innerHTML += `

            <div class="request-card">

                <h3>
                    ${request.requesterName}
                </h3>

                <p>
                    <strong>
                        Can Teach:
                    </strong>

                    ${request.skillOffered}
                </p>

                <p>
                    <strong>
                        Wants To Learn:
                    </strong>

                    ${request.skillWanted}
                </p>

                <p>
                    ${request.description}
                </p>

                <!-- ========================= -->
                <!-- INTEREST FORM -->
                <!-- ========================= -->

                ${
    currentUser !== request.requesterName

    ?

    `
    <div class="interest-box">

        <input
            type="text"

            id="name-${request.id}"

            placeholder="Your Name"
        >

        <input
            type="text"

            id="phone-${request.id}"

            placeholder="Your Phone Number"
        >

        <button
            onclick="acceptRequest(${request.id})"
        >
            I'm Interested
        </button>

    </div>
    `

    :

    `
    <p>
        <strong>
            Your Request
        </strong>
    </p>
    `
}

            </div>
        `;
    });
}

// =========================
// ACCEPT REQUEST
// =========================

function acceptRequest(id) {

    const interestedUserName =
        document.getElementById(
            `name-${id}`
        ).value;

    const interestedUserPhone =
        document.getElementById(
            `phone-${id}`
        ).value;

    // =========================
    // VALIDATION
    // =========================

    if (
        !interestedUserName ||
        !interestedUserPhone
    ) {

        alert("Enter your details");

        return;
    }

    // =========================
    // API CALL
    // =========================

    const token =
    localStorage.getItem("token");

fetch(`${API_URL}/accept/${id}`, {

    method: "PUT",

    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    },

    body: JSON.stringify({

        interestedUserName,
        interestedUserPhone
    })
})
    .then(response => response.json())

    .then(data => {

        alert(
            "Exchange Accepted ✅"
        );

        loadRequests();
    })

    .catch(error => {

        console.error(error);

        alert("Something went wrong");
    });
}

// =========================
// CLEAR FORM
// =========================

function clearForm() {

    document.getElementById(
        "requesterName"
    ).value = "";

    document.getElementById(
        "requesterPhone"
    ).value = "";

    document.getElementById(
        "skillOffered"
    ).value = "";

    document.getElementById(
        "skillWanted"
    ).value = "";

    document.getElementById(
        "description"
    ).value = "";
}
function showSection(sectionId) {

    const sections =
        document.querySelectorAll(
            ".section"
        );

    sections.forEach(section => {

        section.style.display = "none";
    });

    document.getElementById(
        sectionId
    ).style.display = "block";
}
/* ========================= */
/* OPEN SECTIONS */
/* ========================= */

function openSection(type) {

    const create =
        document.getElementById("createSection");

    const explore =
        document.getElementById("exploreSection");

    const success =
        document.getElementById("successSection");

    create.classList.remove(
        "active-section"
    );

    explore.classList.remove(
        "active-section"
    );

    success.classList.remove(
        "active-section"
    );

    create.classList.add(
        "hidden-section"
    );

    explore.classList.add(
        "hidden-section"
    );

    success.classList.add(
        "hidden-section"
    );

    if (type === "create") {

        create.classList.remove(
            "hidden-section"
        );

        create.classList.add(
            "active-section"
        );
    }

    if (type === "explore") {

        explore.classList.remove(
            "hidden-section"
        );

        explore.classList.add(
            "active-section"
        );
    }

    if (type === "success") {

        success.classList.remove(
            "hidden-section"
        );

        success.classList.add(
            "active-section"
        );
    }
}