/* =====================================================
   MONTHLY REPORT ASSISTANT
   ACADEMIA POLIGLOTA

   Reporting standards:
   - British English
   - Angolan Portuguese
   - Evidence-based analysis
   - No invented student performance
   - No unnecessary rewriting
   ===================================================== */


/* =====================================================
   LANGUAGE MESSAGES
   ===================================================== */


const dictionary = {

    en: {

        good: "Good Enough",

        minor: "Minor Improvements",

        revision: "Needs Revision",

        incomplete: "Incomplete Report",

        goodMessage:
            "This is a good-quality report. It follows the reporting guidelines and requires no changes.",

        minorMessage:
            "The report is generally satisfactory. A few minor adjustments may improve its clarity or consistency.",

        revisionMessage:
            "The report requires some revisions to meet the monthly reporting guidelines.",

        incompleteMessage:
            "The report is missing essential information and cannot yet be considered complete.",

        progress:
            "Progress and strengths are adequately documented.",

        communication:
            "Information about confidence and communication has been provided.",

        improvement:
            "At least one area for improvement has been identified.",

        recommendation:
            "Recommendations have been included.",

        missingProgress:
            "Include specific observations about the student's progress or strengths.",

        missingCommunication:
            "Consider including an observation about the student's confidence or communication development.",

        missingImprovement:
            "Identify at least one specific area requiring further development.",

        missingRecommendation:
            "Include a recommendation directly related to the identified area for improvement.",

        vagueImprovement:
            "The improvement section may be too general. Consider identifying a specific language skill.",

        informal:
            "Review informal or subjective expressions to maintain a professional tone.",

        short:
            "The observations may require further detail to provide a meaningful assessment.",

        professional:
            "The report maintains an appropriate professional tone.",

        noChanges:
            "No changes are necessary based on the checks performed.",

        reportGenerated:
            "The report has been prepared using the teacher's original observations.",

        missingName:
            "Please enter the student's name.",

        missingMonth:
            "Please select the reporting month.",

        missingEssential:
            "Progress and at least one area for improvement are required before generating the report."

    },


    pt: {

        good: "Relatório Adequado",

        minor: "Pequenos Ajustes",

        revision: "Necessita de Revisão",

        incomplete: "Relatório Incompleto",

        goodMessage:
            "O relatório apresenta uma qualidade adequada, cumpre as orientações estabelecidas e não necessita de alterações.",

        minorMessage:
            "O relatório é, de um modo geral, satisfatório. Alguns pequenos ajustes poderão melhorar a sua clareza ou consistência.",

        revisionMessage:
            "O relatório necessita de algumas alterações para cumprir as orientações de elaboração dos relatórios mensais.",

        incompleteMessage:
            "O relatório não contém informação essencial e ainda não pode ser considerado completo.",

        progress:
            "O progresso e os pontos fortes do aluno estão devidamente documentados.",

        communication:
            "Foram incluídas informações sobre a confiança e o desenvolvimento da comunicação.",

        improvement:
            "Foi identificada pelo menos uma área que necessita de melhoria.",

        recommendation:
            "Foram incluídas recomendações.",

        missingProgress:
            "Inclua observações específicas sobre o progresso ou os pontos fortes do aluno.",

        missingCommunication:
            "Considere incluir uma observação sobre a confiança ou o desenvolvimento da comunicação do aluno.",

        missingImprovement:
            "Identifique pelo menos uma competência ou área específica que necessite de desenvolvimento.",

        missingRecommendation:
            "Inclua uma recomendação directamente relacionada com a área identificada para melhoria.",

        vagueImprovement:
            "A área de melhoria poderá estar demasiado genérica. Considere identificar uma competência linguística específica.",

        informal:
            "Reveja as expressões informais ou subjectivas para manter um tom profissional.",

        short:
            "As observações poderão necessitar de mais detalhes para permitir uma avaliação significativa.",

        professional:
            "O relatório mantém um tom profissional adequado.",

        noChanges:
            "Não são necessárias alterações com base nas verificações efectuadas.",

        reportGenerated:
            "O relatório foi elaborado com base nas observações originais do professor.",

        missingName:
            "Introduza o nome do aluno.",

        missingMonth:
            "Seleccione o mês a que o relatório corresponde.",

        missingEssential:
            "É necessário incluir o progresso e pelo menos uma área de melhoria antes de elaborar o relatório."

    }

};



/* =====================================================
   KEYWORD CATEGORIES

   Keywords identify topics, not achievements.
   A keyword alone is never proof of progress.
   ===================================================== */


const categories = {

    progress: [

        "progress",
        "improved",
        "improvement",
        "developed",
        "understanding",
        "demonstrated",
        "demonstrates",
        "achievement",
        "strength",
        "performance",
        "progresso",
        "melhoria",
        "melhorou",
        "desenvolveu",
        "compreensão",
        "demonstra",
        "desempenho",
        "evolução"

    ],


    improvement: [

        "grammar",
        "accuracy",
        "pronunciation",
        "vocabulary",
        "fluency",
        "listening",
        "speaking",
        "reading",
        "writing",
        "sentence construction",
        "language structures",
        "difficulty",
        "struggles",
        "requires practice",
        "gramática",
        "precisão",
        "pronúncia",
        "vocabulário",
        "fluência",
        "compreensão oral",
        "expressão oral",
        "leitura",
        "escrita",
        "construção frásica",
        "estruturas linguísticas",
        "dificuldade",
        "necessita de prática"

    ]

};



/* =====================================================
   GENERAL FUNCTIONS
   ===================================================== */


function getLanguage() {

    return document.getElementById("reportLanguage").value;

}


function getValue(id) {

    return document.getElementById(id).value.trim();

}


function collectData() {

    return {

        name: getValue("studentName"),

        month: getValue("reportMonth"),

        language: getLanguage(),

        level: getValue("studentLevel"),

        progress: getValue("progress"),

        communication: getValue("communication"),

        improvement: getValue("improvement"),

        recommendations: getValue("recommendations")

    };

}


function containsKeyword(text, words) {

    const normalized = text.toLowerCase();

    return words.some(word =>

        normalized.includes(word.toLowerCase())

    );

}


function addFeedback(container, message) {

    const item = document.createElement("div");

    item.className = "feedback-item";

    item.textContent = message;

    container.appendChild(item);

}


function checkItem(container, label, passed) {

    const item = document.createElement("div");

    item.className = "check-item";


    const icon = document.createElement("span");

    icon.className = "check-icon " + (

        passed ? "pass" : "fail"

    );

    icon.textContent = passed ? "✓" : "✕";


    const text = document.createElement("span");

    text.textContent = label;


    item.appendChild(icon);

    item.appendChild(text);

    container.appendChild(item);

}



/* =====================================================
   REPORT ANALYSIS
   ===================================================== */


function analyseReport() {

    const data = collectData();

    const lang = dictionary[data.language];


    if (!data.progress && !data.improvement) {

        alert(lang.missingEssential);

        return;

    }


    const checks = [];

    const feedback = [];

    const suggestions = [];



    /* -----------------------------------------------
       1. PROGRESS AND STRENGTHS
    ----------------------------------------------- */


    const hasProgress = data.progress.length > 0;


    checks.push({

        label: "Progress and strengths",

        passed: hasProgress

    });


    if (hasProgress) {

        feedback.push(lang.progress);

    } else {

        suggestions.push(lang.missingProgress);

    }



    /* -----------------------------------------------
       2. COMMUNICATION
    ----------------------------------------------- */


    const hasCommunication = data.communication.length > 0;


    checks.push({

        label: "Confidence and communication",

        passed: hasCommunication

    });


    if (hasCommunication) {

        feedback.push(lang.communication);

    } else {

        suggestions.push(lang.missingCommunication);

    }



    /* -----------------------------------------------
       3. AREAS FOR IMPROVEMENT
    ----------------------------------------------- */


    const hasImprovement = data.improvement.length > 0;


    checks.push({

        label: "Areas for improvement",

        passed: hasImprovement

    });


    if (hasImprovement) {

        feedback.push(lang.improvement);

    } else {

        suggestions.push(lang.missingImprovement);

    }



    /* -----------------------------------------------
       4. RECOMMENDATIONS
    ----------------------------------------------- */


    const hasRecommendations =

        data.recommendations.length > 0;


    checks.push({

        label: "Recommendations",

        passed: hasRecommendations

    });


    if (hasRecommendations) {

        feedback.push(lang.recommendation);

    } else {

        suggestions.push(lang.missingRecommendation);

    }



    /* -----------------------------------------------
       5. SPECIFICITY
    ----------------------------------------------- */


    const specificImprovement =

        data.improvement.split(/\s+/).length >= 5;


    checks.push({

        label: "Specificity of observations",

        passed: specificImprovement

    });


    if (!specificImprovement && hasImprovement) {

        suggestions.push(lang.vagueImprovement);

    }



    /* -----------------------------------------------
       6. PROFESSIONAL LANGUAGE
    ----------------------------------------------- */


    const informalExpressions = [

        "amazing",

        "awesome",

        "super good",

        "very bad",

        "lazy",

        "perfect student",

        "fantastic",

        "incredible",

        "doing great",

        "incrível",

        "fantástico",

        "muito mau",

        "preguiçoso",

        "perfeito"

    ];


    const fullText = [

        data.progress,

        data.communication,

        data.improvement,

        data.recommendations

    ].join(" ");


    const hasInformalLanguage = containsKeyword(

        fullText,

        informalExpressions

    );


    checks.push({

        label: "Professional language",

        passed: !hasInformalLanguage

    });


    if (hasInformalLanguage) {

        suggestions.push(lang.informal);

    } else {

        feedback.push(lang.professional);

    }



    /* -----------------------------------------------
       7. REPORT LENGTH
    ----------------------------------------------- */


    const totalWords = fullText.split(/\s+/).filter(Boolean).length;


    const adequateLength = totalWords >= 15;


    checks.push({

        label: "Sufficient information",

        passed: adequateLength

    });


    if (!adequateLength) {

        suggestions.push(lang.short);

    }



    /* -----------------------------------------------
       FINAL ASSESSMENT
    ----------------------------------------------- */


    const passed = checks.filter(

        item => item.passed

    ).length;


    const score = Math.round(

        (passed / checks.length) * 100

    );


    const missingEssential =

        !hasProgress || !hasImprovement;


    const hasMinorIssues =

        suggestions.length > 0;


    let assessment;

    let message;


    if (missingEssential) {

        assessment = lang.incomplete;

        message = lang.incompleteMessage;

    }

    else if (score >= 85 && !hasMinorIssues) {

        assessment = lang.good;

        message = lang.goodMessage;

    }

    else if (score >= 60) {

        assessment = lang.minor;

        message = lang.minorMessage;

    }

    else {

        assessment = lang.revision;

        message = lang.revisionMessage;

    }



    /* -----------------------------------------------
       DISPLAY RESULTS
    ----------------------------------------------- */


    document.getElementById("analysisResults")

        .classList.remove("hidden");


    document.getElementById("qualityScore").textContent =

        assessment;


    document.getElementById("qualityMessage").textContent =

        message;


    document.getElementById("scoreNumber").textContent =

        score + "%";


    const circle = document.getElementById("scoreCircle");


    circle.style.borderColor =

        missingEssential ? "#c64b4b" :

        score >= 85 ? "#16865b" :

        score >= 60 ? "#c58b2a" :

        "#c64b4b";



    /* -----------------------------------------------
       CHECKLIST
    ----------------------------------------------- */


    const checksList = document.getElementById("checksList");

    checksList.replaceChildren();


    checks.forEach(item => {

        checkItem(

            checksList,

            item.label,

            item.passed

        );

    });



    /* -----------------------------------------------
       FEEDBACK
    ----------------------------------------------- */


    const feedbackList = document.getElementById("feedbackList");

    feedbackList.replaceChildren();


    feedback.forEach(message => {

        addFeedback(feedbackList, message);

    });



    /* -----------------------------------------------
       SUGGESTIONS
    ----------------------------------------------- */


    const suggestionsList = document.getElementById("suggestionsList");

    suggestionsList.replaceChildren();


    if (suggestions.length === 0) {

        addFeedback(

            suggestionsList,

            lang.noChanges

        );

    } else {

        suggestions.forEach(message => {

            addFeedback(suggestionsList, message);

        });

    }


    document.getElementById("analysisResults")

        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}



/* =====================================================
   GENERATE FINAL REPORT

   IMPORTANT:
   The system preserves the teacher's original wording.

   It does not automatically rewrite, translate or invent
   student performance.
   ===================================================== */


function generateReport() {

    const data = collectData();

    const lang = dictionary[data.language];


    if (!data.name) {

        alert(lang.missingName);

        return;

    }


    if (!data.month) {

        alert(lang.missingMonth);

        return;

    }


    if (!data.progress || !data.improvement) {

        alert(lang.missingEssential);

        return;

    }


    /* PARAGRAPH 1 */

    let paragraph1 = data.progress;


    if (data.communication) {

        paragraph1 += " " + data.communication;

    }


    /* PARAGRAPH 2 */

    let paragraph2 = data.improvement;


    if (data.recommendations) {

        paragraph2 += " " + data.recommendations;

    }


    /* FINAL REPORT */

    const report =

        paragraph1.trim() +

        "\n\n" +

        paragraph2.trim();


    document.getElementById("generatedStudent").textContent =

        data.name;


    document.getElementById("generatedReport").value =

        report;


    document.getElementById("generatedSection")

        .classList.remove("hidden");


    document.getElementById("generatedSection")

        .scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}



/* =====================================================
   COPY REPORT
   ===================================================== */


function copyReport() {

    const report = document.getElementById("generatedReport");


    navigator.clipboard.writeText(report.value)

        .then(() => {

            alert("Report copied successfully.");

        })

        .catch(() => {

            report.select();

            document.execCommand("copy");

            alert("Report copied.");

        });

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

        "Student: " + data.name + "\n" +

        "Month: " + data.month + "\n" +

        "English Level: " + (data.level || "Not specified") +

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

        data.name.replace(/\s+/g, "_") +

        "_Monthly_Report.txt";


    link.click();


    URL.revokeObjectURL(url);

}
