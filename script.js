/* =========================================================
   MONTHLY REPORT ASSISTANT
   Rule-Based Analysis Engine
   Academia Poliglota
   ========================================================= */


/* =========================================================
   ELEMENTS
   ========================================================= */

const analyseButton = document.getElementById("analyseButton");

const results = document.getElementById("results");

const checklist = document.getElementById("checklist");

const feedback = document.getElementById("feedback");

const suggestions = document.getElementById("suggestions");

const finalReport = document.getElementById("finalReport");


/* =========================================================
   LANGUAGE SETTINGS
   ========================================================= */

const translations = {

    en: {

        good: "Good Report",
        minor: "Minor Improvements",
        revision: "Revision Recommended",
        incomplete: "Incomplete Information",

        goodMessage:
            "The report contains the essential information and follows the reporting requirements.",

        minorMessage:
            "The report is generally complete, but some improvements are recommended.",

        revisionMessage:
            "The report requires additional attention before it can be approved.",

        incompleteMessage:
            "There is insufficient information to generate a reliable monthly report.",

        checks: {

            progress: "Student progress",
            strengths: "Demonstrated strengths",
            improvements: "Areas for improvement",
            recommendations: "Constructive recommendations",
            additional: "Additional observations",
            structure: "Report structure"

        },

        missingProgress:
            "Add specific observations about the student's development.",

        missingStrengths:
            "Provide at least one observed strength or demonstrated ability.",

        missingImprovements:
            "Identify a genuine area requiring further development.",

        missingRecommendations:
            "Provide a recommendation related to the identified development needs.",

        missingAdditional:
            "No additional observations were provided. This is optional.",

        missingStudent:
            "Enter the student's name.",

        missingMonth:
            "Select the reporting month.",

        missingLevel:
            "Select the student's English level.",

        reportTitle:
            "Monthly Student Progress Report",

        greeting:
            "During the reporting period,",

        improvement:
            "Regarding further development,",

        noReport:
            "The report cannot be generated because essential information is missing.",

        success:
            "The report has been generated using only the information provided by the teacher.",

        copySuccess:
            "Report copied successfully.",

        copyError:
            "Unable to copy the report.",

        noRecommendations:
            "A recommendation cannot be generated without teacher input.",

        noImprovements:
            "No area for improvement was provided. Additional teacher observations are required before a complete report can be generated."

    },


    pt: {

        good: "Relatório adequado",
        minor: "Pequenos ajustes",
        revision: "Revisão recomendada",
        incomplete: "Informação incompleta",

        goodMessage:
            "O relatório contém a informação essencial e cumpre os requisitos estabelecidos.",

        minorMessage:
            "O relatório está globalmente completo, mas existem alguns aspectos que podem ser melhorados.",

        revisionMessage:
            "O relatório necessita de revisão antes de ser aprovado.",

        incompleteMessage:
            "A informação fornecida é insuficiente para elaborar um relatório mensal fiável.",

        checks: {

            progress: "Progresso do aluno",
            strengths: "Competências demonstradas",
            improvements: "Áreas a desenvolver",
            recommendations: "Recomendações construtivas",
            additional: "Observações adicionais",
            structure: "Estrutura do relatório"

        },

        missingProgress:
            "Acrescente observações específicas sobre a evolução do aluno.",

        missingStrengths:
            "Indique pelo menos uma competência ou capacidade demonstrada pelo aluno.",

        missingImprovements:
            "Identifique uma área que necessite de desenvolvimento.",

        missingRecommendations:
            "Apresente uma recomendação relacionada com as necessidades identificadas.",

        missingAdditional:
            "Não foram fornecidas observações adicionais. Este campo é opcional.",

        missingStudent:
            "Introduza o nome do aluno.",

        missingMonth:
            "Seleccione o mês de referência.",

        missingLevel:
            "Seleccione o nível de inglês do aluno.",

        reportTitle:
            "Relatório Mensal de Progresso do Aluno",

        greeting:
            "Durante o período em análise,",

        improvement:
            "Relativamente às áreas a desenvolver,",

        noReport:
            "Não é possível gerar o relatório porque faltam informações essenciais.",

        success:
            "O relatório foi elaborado exclusivamente com base nas informações fornecidas pelo professor.",

        copySuccess:
            "Relatório copiado com sucesso.",

        copyError:
            "Não foi possível copiar o relatório.",

        noRecommendations:
            "Não é possível apresentar recomendações sem informações do professor.",

        noImprovements:
            "Não foi identificada uma área de desenvolvimento. São necessárias observações adicionais do professor para elaborar um relatório completo."

    }

};


/* =========================================================
   COLLECT TEACHER INPUT
   ========================================================= */

function collectData() {

    return {

        student:
            document.getElementById("studentName").value.trim(),

        month:
            document.getElementById("reportMonth").value,

        level:
            document.getElementById("englishLevel").value,

        language:
            document.getElementById("language").value,

        progress:
            document.getElementById("progress").value.trim(),

        strengths:
            document.getElementById("strengths").value.trim(),

        improvements:
            document.getElementById("improvements").value.trim(),

        recommendations:
            document.getElementById("recommendations").value.trim(),

        additional:
            document.getElementById("additionalNotes").value.trim()

    };

}


/* =========================================================
   VALIDATION
   ========================================================= */

function validateData(data, t) {

    const checks = [];

    const fields = [

        {
            key: "progress",
            value: data.progress,
            name: t.checks.progress,
            message: t.missingProgress
        },

        {
            key: "strengths",
            value: data.strengths,
            name: t.checks.strengths,
            message: t.missingStrengths
        },

        {
            key: "improvements",
            value: data.improvements,
            name: t.checks.improvements,
            message: t.missingImprovements
        },

        {
            key: "recommendations",
            value: data.recommendations,
            name: t.checks.recommendations,
            message: t.missingRecommendations
        }

    ];


    fields.forEach(field => {

        checks.push({

            name: field.name,

            status: field.value ? "pass" : "attention",

            explanation: field.value
                ? "Information provided."
                : field.message

        });

    });


    checks.push({

        name: t.checks.additional,

        status: "pass",

        explanation: data.additional
            ? "Additional observations provided."
            : t.missingAdditional

    });


    checks.push({

        name: t.checks.structure,

        status: "pass",

        explanation:
            "The generated report uses the required two-paragraph structure."

    });


    return checks;

}


/* =========================================================
   EVALUATION
   ========================================================= */

function evaluateReport(data) {

    const missing = [];

    if (!data.student) missing.push("student");

    if (!data.month) missing.push("month");

    if (!data.level) missing.push("level");

    if (!data.progress) missing.push("progress");

    if (!data.strengths) missing.push("strengths");

    if (!data.improvements) missing.push("improvements");

    if (!data.recommendations) missing.push("recommendations");


    if (missing.length > 0) {

        return {

            status: "incomplete",

            missing

        };

    }


    return {

        status: "good",

        missing: []

    };

}


/* =========================================================
   GENERATE REPORT
   ========================================================= */

function generateReport(data, t) {

    if (
        !data.progress ||
        !data.strengths ||
        !data.improvements ||
        !data.recommendations
    ) {

        return "";

    }


    let firstParagraph = "";

    let secondParagraph = "";


    if (data.language === "en") {

        firstParagraph =
            `${data.student} demonstrated the following progress during the reporting period: ${data.progress} ` +
            `The student's demonstrated strengths include ${data.strengths}`;


        secondParagraph =
            `Regarding further development, ${data.student} would benefit from focusing on ${data.improvements} ` +
            `The recommended areas of practice are: ${data.recommendations}`;

    }


    if (data.language === "pt") {

        firstParagraph =
            `Durante o período em análise, ${data.student} demonstrou a seguinte evolução: ${data.progress} ` +
            `Entre as competências demonstradas, destacam-se ${data.strengths}`;


        secondParagraph =
            `Relativamente às áreas a desenvolver, ${data.student} deverá continuar a trabalhar ${data.improvements} ` +
            `Recomenda-se, por isso, ${data.recommendations}`;

    }


    return `${firstParagraph.trim()}\n\n${secondParagraph.trim()}`;

}


/* =========================================================
   FEEDBACK
   ========================================================= */

function generateFeedback(data, evaluation, t) {

    const messages = [];


    if (evaluation.status === "incomplete") {

        if (!data.student) messages.push(t.missingStudent);

        if (!data.month) messages.push(t.missingMonth);

        if (!data.level) messages.push(t.missingLevel);

        if (!data.progress) messages.push(t.missingProgress);

        if (!data.strengths) messages.push(t.missingStrengths);

        if (!data.improvements) messages.push(t.missingImprovements);

        if (!data.recommendations) messages.push(t.missingRecommendations);

    } else {

        messages.push(t.success);

    }


    return messages;

}


/* =========================================================
   SUGGESTIONS
   ========================================================= */

function generateSuggestions(data, t) {

    const messages = [];


    if (!data.progress) {

        messages.push(t.missingProgress);

    }


    if (!data.strengths) {

        messages.push(t.missingStrengths);

    }


    if (!data.improvements) {

        messages.push(t.missingImprovements);

    }


    if (!data.recommendations) {

        messages.push(t.missingRecommendations);

    }


    if (!messages.length) {

        messages.push(

            data.language === "en"
                ? "Review the generated report to ensure that all statements accurately reflect your observations."
                : "Reveja o relatório gerado para garantir que todas as afirmações correspondem às suas observações."

        );

    }


    return messages;

}


/* =========================================================
   DISPLAY CHECKLIST
   ========================================================= */

function displayChecklist(items) {

    checklist.innerHTML = "";


    items.forEach(item => {

        const element = document.createElement("div");

        element.className = "check-item";


        const icon = document.createElement("span");

        icon.className = `check-icon ${item.status}`;

        icon.textContent =
            item.status === "pass" ? "✓" : "!";


        const content = document.createElement("div");


        const title = document.createElement("strong");

        title.textContent = item.name;


        const description = document.createElement("p");

        description.textContent = item.explanation;


        content.appendChild(title);

        content.appendChild(description);


        element.appendChild(icon);

        element.appendChild(content);


        checklist.appendChild(element);

    });

}


/* =========================================================
   DISPLAY LISTS
   ========================================================= */

function displayList(container, items) {

    container.innerHTML = "";


    items.forEach(item => {

        const element = document.createElement("div");

        element.className = "result-item";

        element.textContent = item;

        container.appendChild(element);

    });

}


/* =========================================================
   MONTH FORMATTING
   ========================================================= */

function formatMonth(value, language) {

    if (!value) return "";

    const [year, month] = value.split("-").map(Number);

    const date = new Date(year, month - 1, 1, 12);


    return date.toLocaleDateString(

        language === "pt" ? "pt-PT" : "en-GB",

        {
            month: "long",
            year: "numeric"
        }

    );

}


/* =========================================================
   MAIN ANALYSIS
   ========================================================= */

function analyseReport() {

    const data = collectData();

    const t = translations[data.language];

    const evaluation = evaluateReport(data);

    const checks = validateData(data, t);

    const feedbackItems =
        generateFeedback(data, evaluation, t);

    const suggestionItems =
        generateSuggestions(data, t);


    const report = evaluation.status === "incomplete"
        ? ""
        : generateReport(data, t);


    const assessmentTitle = document.getElementById("assessmentTitle");

    const assessmentMessage = document.getElementById("assessmentMessage");

    const assessmentBadge = document.getElementById("assessmentBadge");


    assessmentBadge.className =
        `badge ${evaluation.status}`;

    assessmentBadge.textContent =
        t[evaluation.status];


    assessmentTitle.textContent =
        t[evaluation.status];


    assessmentMessage.textContent =
        evaluation.status === "incomplete"
            ? t.incompleteMessage
            : t.goodMessage;


    displayChecklist(checks);

    displayList(feedback, feedbackItems);

    displayList(suggestions, suggestionItems);


    document.getElementById("outputStudent").textContent =
        data.student || "—";

    document.getElementById("outputMonth").textContent =
        formatMonth(data.month, data.language) || "—";

    document.getElementById("outputLevel").textContent =
        data.level || "—";


    finalReport.value = report;


    if (!report) {

        finalReport.placeholder = t.noReport;

    }


    results.classList.remove("hidden");

    results.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* =========================================================
   COPY REPORT
   ========================================================= */

async function copyReport() {

    const text = finalReport.value.trim();

    if (!text) return;


    try {

        await navigator.clipboard.writeText(text);

        const button = document.getElementById("copyButton");

        button.textContent = "Copied!";

        setTimeout(() => {

            button.textContent = "Copy Report";

        }, 2000);

    } catch (error) {

        alert("Unable to copy the report.");

    }

}


/* =========================================================
   DOWNLOAD REPORT
   ========================================================= */

function downloadReport() {

    const data = collectData();

    const report = finalReport.value.trim();

    if (!report) return;


    const content =

        `ACADEMIA POLIGLOTA\n` +

        `MONTHLY STUDENT PROGRESS REPORT\n\n` +

        `Student: ${data.student}\n` +

        `Month: ${formatMonth(data.month, data.language)}\n` +

        `Level: ${data.level}\n\n` +

        `${report}`;


    const blob = new Blob(

        [content],

        { type: "text/plain;charset=utf-8" }

    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");


    link.href = url;

    link.download =

        `Monthly_Report_${data.student.replace(/\s+/g, "_")}.txt`;


    link.click();


    URL.revokeObjectURL(url);

}


/* =========================================================
   EVENT LISTENERS
   ========================================================= */

analyseButton.addEventListener("click", analyseReport);

document
    .getElementById("copyButton")
    .addEventListener("click", copyReport);

document
    .getElementById("downloadButton")
    .addEventListener("click", downloadReport);
