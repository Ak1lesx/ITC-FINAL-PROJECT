// Search bar + "Go to job #" dropdown for the 60-job list (content.html)
document.addEventListener("DOMContentLoaded", function() {
    var list = document.querySelector(".job-list");
    if (!list) return;

    var cards = Array.prototype.slice.call(list.querySelectorAll(".job-mini"));
    var search = document.getElementById("job-search");
    var jump = document.getElementById("job-jump");
    var count = document.getElementById("job-count");
    var empty = document.getElementById("no-results");

    // 1. Give every job a permanent number, an id and searchable text
    list.classList.add("numbered");
    cards.forEach(function(card, i) {
        var number = i + 1;
        card.id = "job-" + number;

        var title = card.querySelector("h2");
        if (title) title.setAttribute("data-num", number);

        card.setAttribute("data-search", card.textContent.toLowerCase().replace(/\s+/g, " "));
    });

    // 2. Fill the "Go to job #" dropdown with 1 to 60
    if (jump) {
        cards.forEach(function(card, i) {
            var option = document.createElement("option");
            option.value = "job-" + (i + 1);
            option.textContent = i + 1;
            jump.appendChild(option);
        });

        jump.addEventListener("change", function() {
            if (!jump.value) return;
            var id = jump.value;

            // clear the search first so the chosen job is visible
            if (search && search.value) {
                search.value = "";
                filter();
            }

            goTo(id);
            jump.value = "";
        });
    }

    // 3. Search: every word typed must appear in the job's text
    if (search) search.addEventListener("input", filter);

    function filter() {
        var words = search ? search.value.toLowerCase().split(/\s+/).filter(Boolean) : [];
        var shown = 0;

        cards.forEach(function(card) {
            var text = card.getAttribute("data-search");
            var match = words.every(function(word) {
                return text.indexOf(word) !== -1;
            });
            card.classList.toggle("is-hidden", !match);
            if (match) shown++;
        });

        if (count) {
            count.textContent = words.length ?
                "Showing " + shown + " of " + cards.length + " jobs" :
                cards.length + " jobs";
        }
        if (empty) empty.hidden = shown !== 0;
    }

    // Scroll to a job and flash it so it is easy to spot
    function goTo(id) {
        var card = document.getElementById(id);
        if (!card) return;

        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.classList.remove("flash");
        void card.offsetWidth; // restart the animation
        card.classList.add("flash");
        setTimeout(function() {
            card.classList.remove("flash");
        }, 1600);
    }

    filter();
    if (location.hash) goTo(location.hash.slice(1));
});