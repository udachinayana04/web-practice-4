"use strict";

window.addEventListener("load", function () {
    bindAgeOutput();
    renderStudyLoadChart();
    bindDemoForm();
});

function syncAgeOutput() {
    const ageInput = document.getElementById("age");
    const ageOutput = document.getElementById("ageOutput");

    if (!ageInput || !ageOutput) {
        return;
    }

    ageOutput.value = ageInput.value;
    ageOutput.textContent = ageInput.value;
}

function bindAgeOutput() {
    const ageInput = document.getElementById("age");

    if (!ageInput) {
        return;
    }

    syncAgeOutput();
    ageInput.addEventListener("input", syncAgeOutput);
}

function renderStudyLoadChart() {
    const chartNode = document.getElementById("studyLoadChart");

    if (!chartNode || typeof window.Plotly === "undefined") {
        return;
    }

    const days = ["Понедельник", "Вторник", "Среда", "Четверг"];
    const lessons = [3, 3, 2, 4];
    const hours = [4.2, 4.2, 2.8, 5.6];

    const trace = {
        type: "bar",
        x: days,
        y: lessons,
        text: lessons.map(function (value) {
            return value + " пары";
        }),
        textposition: "outside",
        cliponaxis: false,
        customdata: hours,
        hovertemplate: "%{x}<br>Пар: %{y}<br>Академических часов: %{customdata}<extra></extra>",
        marker: {
            color: ["#A76811", "#1348FF", "#7A89B8", "#101626"],
            line: {
                color: "#ffffff",
                width: 1.5
            }
        }
    };

    const layout = {
        paper_bgcolor: "rgba(0,0,0,0)",
        plot_bgcolor: "rgba(0,0,0,0)",
        margin: { l: 56, r: 20, t: 16, b: 64 },
        font: {
            family: "Manrope, sans-serif",
            color: "#171d28",
            size: 14
        },
        yaxis: {
            title: "Количество пар",
            dtick: 1,
            rangemode: "tozero",
            gridcolor: "rgba(16, 22, 38, 0.08)",
            zerolinecolor: "rgba(16, 22, 38, 0.12)"
        },
        xaxis: {
            tickfont: {
                size: 13
            }
        }
    };

    const config = {
        responsive: true,
        displayModeBar: false
    };

    window.Plotly.newPlot(chartNode, [trace], layout, config);
}

function bindDemoForm() {
    const form = document.getElementById("feedbackForm");
    const status = document.getElementById("formStatus");

    if (!form || !status) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            status.classList.add("d-none");
            return;
        }

        form.classList.add("was-validated");
        status.classList.remove("d-none");
    });

    form.addEventListener("reset", function () {
        form.classList.remove("was-validated");
        status.classList.add("d-none");
        window.setTimeout(syncAgeOutput, 0);
    });
}
