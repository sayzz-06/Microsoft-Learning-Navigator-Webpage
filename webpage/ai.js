let steps = document.querySelectorAll(".step");
let checkboxes = document.querySelectorAll(".step-check");

function completeStep(index) {
    let step = steps[index];
    let checkbox = checkboxes[index];

    if (checkbox.checked == false) {
        return;
    }

    let card = step.querySelector(".card");
    let status = step.querySelector(".status");
    let badge = step.querySelector(".badge");

    card.classList.remove("card-active");
    card.classList.add("card-completed");

    status.classList.remove("status-active");
    status.classList.add("status-completed");
    status.innerText = "✓";

    badge.classList.remove("badge-active");
    badge.classList.add("badge-completed");
    badge.innerText = "Completed";

    checkbox.disabled = true;

    let small = card.querySelector("small");

    if (small) {
        small.style.display = "none";
    }

    if (index + 1 < steps.length) {
        let nextStep = steps[index + 1];
        let nextCard = nextStep.querySelector(".card");
        let nextStatus = nextStep.querySelector(".status");
        let nextBadge = nextStep.querySelector(".badge");
        let nextCheckbox = checkboxes[index + 1];
        let nextSmall = nextCard.querySelector("small");

        nextCard.classList.remove("card-locked");
        nextCard.classList.add("card-active");

        nextStatus.classList.remove("status-locked");
        nextStatus.classList.add("status-active");
        nextStatus.innerText = "●";

        nextBadge.classList.remove("badge-locked");
        nextBadge.classList.add("badge-active");
        nextBadge.innerText = "Available";

        nextCheckbox.disabled = false;

        if (nextSmall) {
            nextSmall.style.display = "none";
        }
    }
}

checkboxes.forEach(function(checkbox, index) {
    checkbox.addEventListener("change", function() {
        completeStep(index);
    });
});