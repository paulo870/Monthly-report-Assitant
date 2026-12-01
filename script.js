/* =====================================================
   ACADEMIA POLIGLOTA
   MONTHLY REPORT ASSISTANT

   AI-powered report analysis
   ===================================================== */


/* =====================================================
   SUPABASE CONFIGURATION
   ===================================================== */

const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";

const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";


const supabaseClient = window.supabase.createClient(

    SUPABASE_URL,

    SUPABASE_ANON_KEY

);



/* =====================================================
   APPLICATION STATE
   ===================================================== */

let currentAnalysis = null;



/* =====================================================
   DOM HELPERS
   ===================================================== */

function getValue(id) {

    return document.getElementById(id).value.trim();

}


function show(id) {

    document.getElementById(id).classList.remove("hidden");

}


function hide(id) {

    document.getElementById(id).classList.add("hidden");

}


function addTextElement(container, className, text) {

    const element = document.createElement("div");

    element.className = className;

    element.textContent = text;

    container.appendChild(element);

    return element;

}



/* =====================================================
   COLLECT INFORMATION
   ===================================================== */

function collectData() {

    return {

        student_name: getValue("studentName"),

        reporting_month: getValue("reportMonth"),

        english_level: getValue("studentLevel"),

        language: getValue("reportLanguage"),

        original_report: getValue("originalReport")

    };

}



/* =====================================================
   ANALYSE REPORT
   ===================================================== */

async function analyseReport() {

    const data = collectData();


    if (!data.original_report) {

        alert("Please enter the teacher's report or observations.");

        return;

    }


    if (data.original_report.length > 12000) {

        alert("The report is too long. Please shorten it to 12,000 characters.");

        return;

    }


    const button = document.getElementById("analyseBtn");

    const loading = document.getElementById("loading");


    button.disabled = true;

    button.style.opacity = ".5";

    show("loading");

    hide("analysisSection");


    try {

        document.getElementById("loadingMessage").textContent =

            "Analysing the teacher's original observations.";


        const { data: sessionData, error: sessionError } =

            await supabaseClient.auth.getSession();


        if (sessionError || !sessionData.session) {

            throw new Error(

                "You must be authenticated to use the reporting assistant."

            );

        }


        const response = await fetch(

            SUPABASE_URL + "/functions/v1/analyse-report",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Authorization":

                        "Bearer " + sessionData.session.access_token,

                    "apikey": SUPABASE_ANON_KEY

                },

                body: JSON.stringify(data)

            }

        );


        const result = await response.json();


        if (!response.ok) {

            throw new Error(

                result.error || "The analysis could not be completed."

            );

        }


        currentAnalysis = result;


        displayAnalysis(result);


        show("analysisSection");


        document.getElementById("analysisSection")

            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });


    }

    catch (error) {

        console.error(error);

        alert(error.message || "An unexpected error occurred.");

    }

    finally {

        hide("loading");

        button.disabled = false;

        button.style.opacity = "1";

    }

}



/* =====================================================
   DISPLAY ANALYSIS
   ===================================================== */

function displayAnalysis(result) {

    const language = getValue("reportLanguage");


    const assessment = result.assessment;


    const title = document.getElementById("assessmentTitle");

    const message = document.getElementById("assessmentMessage");

    const card = document.getElementById("assessmentCard");

    const icon = document.getElementById("assessmentIcon");


    const labels = {

        good: language === "en"

            ? "GOOD ENOUGH"

            : "RELATÓRIO ADEQUADO",

        minor: language === "en"

            ? "MINOR IMPROVEMENTS"

            : "PEQUENOS AJUSTES",

        revision: language === "en"

            ? "NEEDS REVISION"

            : "NECESSITA DE REVISÃO",

        incomplete: language === "en"

            ? "INCOMPLETE"

            : "INCOMPLETO"

    };


    card.className = "assessment-card";


    if (assessment === "minor") {

        card.classList.add("minor");

        icon.textContent = "!";

    }

    else if (assessment === "revision" ||

             assessment === "incomplete") {

        card.classList.add(assessment);

        icon.textContent = "!";

    }

    else {

        icon.textContent = "✓";

    }


    title.textContent = labels[assessment] || assessment;


    message.textContent = result.assessment_message;



    /* REPORTING CHECKS */

    const checksList = document.getElementById("checksList");

    checksList.replaceChildren();


    result.checks.forEach(check => {

        const item = document.createElement("div");

        item.className = "check-item";


        const icon = document.createElement("span");

        icon.className = "check-icon " +

            (check.status === "pass" ? "pass" : "fail");

        icon.textContent =

            check.status === "pass" ? "✓" : "✕";


        const content = document.createElement("div");


        const heading = document.createElement("strong");

        heading.textContent = check.name;


        const detail = document.createElement("span");

        detail.className = "check-detail";

        detail.textContent = check.explanation;


        content.appendChild(heading);

        content.appendChild(detail);


        item.appendChild(icon);

        item.appendChild(content);


        checksList.appendChild(item);

    });



    /* PROFESSIONAL FEEDBACK */

    const feedbackList = document.getElementById("feedbackList");

    feedbackList.replaceChildren();


    result.feedback.forEach(item => {

        addTextElement(

            feedbackList,

            "feedback-item",

            item

        );

    });



    /* SUGGESTIONS */

    const suggestionsList = document.getElementById("suggestionsList");

    const suggestionsBlock = document.getElementById("suggestionsBlock");


    suggestionsList.replaceChildren();


    if (result.suggestions.length === 0) {

        addTextElement(

            suggestionsList,

            "feedback-item",

            language === "en"

                ? "No changes are necessary. The report already meets the required standards."

                : "Não são necessárias alterações. O relatório já cumpre os critérios estabelecidos."

        );

        suggestionsBlock.classList.remove("suggestions-block");

    }

    else {

        suggestionsBlock.classList.add("suggestions-block");


        result.suggestions.forEach(item => {

            addTextElement(

                suggestionsList,

                "feedback-item",

                item

            );

        });

    }



    /* EVIDENCE */

    const evidenceList = document.getElementById("evidenceList");

    evidenceList.replaceChildren();


    result.evidence.forEach(item => {

        const box = document.createElement("div");

        box.className = "evidence-item";


        const title = document.createElement("strong");

        title.textContent = item.claim;


        const quote = document.createElement("blockquote");

        quote.textContent = item.source_quote || "No direct quotation supplied.";


        const explanation = document.createElement("p");

        explanation.textContent = item.explanation;


        box.appendChild(title);

        box.appendChild(quote);

        box.appendChild(explanation);


        evidenceList.appendChild(box);

    });



    /* FINAL REPORT */

    document.getElementById("generatedReport").value =

        result.final_report;


    const changeStatus = document.getElementById("changeStatus");


    changeStatus.textContent = result.changes_made

        ? (language === "en" ? "IMPROVED VERSION" : "VERSÃO REVISTA")

        : (language === "en" ? "ORIGINAL PRESERVED" : "ORIGINAL PRESERVADO");

}



/* =====================================================
   COPY REPORT
   ===================================================== */

async function copyReport() {

    const report = getValue("generatedReport");


    if (!report) return;


    try {

        await navigator.clipboard.writeText(report);

        alert("Report copied successfully.");

    }

    catch {

        alert("Unable to copy the report. Please select and copy it manually.");

    }

}



/* =====================================================
   DOWNLOAD REPORT
   ===================================================== */

function downloadReport() {

    const data = collectData();

    const report = getValue("generatedReport");


    if (!report) return;


    const content =

        "ACADEMIA POLIGLOTA\n" +

        "MONTHLY STUDENT REPORT\n\n" +

        "Student: " + data.student_name + "\n" +

        "Month: " + data.reporting_month + "\n" +

        "Level: " + (data.english_level || "Not specified") +

        "\n\n" +

        report;


    const blob = new Blob(

        [content],

        { type: "text/plain;charset=utf-8" }

    );


    const url = URL.createObjectURL(blob);


    const link = document.createElement("a");

    link.href = url;


    link.download =

        data.student_name.replace(/\s+/g, "_") +

        "_Monthly_Report.txt";


    link.click();


    URL.revokeObjectURL(url);

}
