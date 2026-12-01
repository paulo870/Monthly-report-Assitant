/* =========================================================
   ACADEMIA POLIGLOTA
   MONTHLY REPORT ASSISTANT
   Browser-only report analysis
   ========================================================= */


/* =========================================================
   ELEMENTS
   ========================================================= */

const form = document.getElementById("report-form");

const existingReport = document.getElementById("existing-report");
const finalReport = document.getElementById("final-report");

const totalClassesInput = document.getElementById("total-classes");
const attendedClassesInput = document.getElementById("attended-classes");

const attendancePercentage = document.getElementById("attendance-percentage");
const attendanceAttended = document.getElementById("attendance-attended");
const attendanceMissed = document.getElementById("attendance-missed");

const attendanceSummary = document.getElementById("attendance-summary");

const scoreInputs = {
    vocabulary: document.getElementById("score-vocabulary"),
    listening: document.getElementById("score-listening"),
    reading: document.getElementById("score-reading"),
    engagement: document.getElementById("score-engagement")
};

const scoreTotal = document.getElementById("score-total");
const scorePercentage = document.getElementById("score-percentage");

const analysisSection = document.getElementById("analysis-section");

const findingsList = document.getElementById("findings-list");
const studentOverview = document.getElementById("student-overview");
const scoreBreakdown = document.getElementById("score-breakdown");

const reportState = document.getElementById("report-state");

const approvalMessage = document.getElementById("approval-message");


/* =========================================================
   DATA
   ========================================================= */

const categories = {

    vocabulary: {
        label: "Vocabulary & Grammar",

        keywords: [
            "vocabulary",
            "grammar",
            "lexical",
            "grammatical",
            "word choice",
            "sentence structure",
            "vocabulário",
            "gramática",
            "estrutura frásica",
            "estrutura das frases"
        ]
    },

    listening: {
        label: "Listening & Speaking",

        keywords: [
            "listening",
            "speaking",
            "pronunciation",
            "fluency",
            "oral communication",
            "conversation",
            "listening comprehension",
            "compreensão oral",
            "expressão oral",
            "pronúncia",
            "fluência",
            "comunicação oral",
            "conversação"
        ]
    },

    reading: {
        label: "Reading & Writing",

        keywords: [
            "reading",
            "writing",
            "reading comprehension",
            "written expression",
            "written communication",
            "leitura",
            "escrita",
            "compreensão escrita",
            "expressão escrita"
        ]
    },

    engagement: {
        label: "In-class Engagement",

        keywords: [
            "engagement",
            "participation",
            "class participation",
            "classroom participation",
            "involvement",
            "contribution",
            "contributes",
            "contributed",
            "participação",
            "envolvimento",
            "contribuição",
            "intervenção nas aulas"
        ]
    }

};


const positiveExpressions = [
    "excellent",
    "exceptional",
    "outstanding",
    "very strong",
    "highly proficient",
    "demonstrates strong",
    "demonstrates excellent",
    "has mastered",
    "confidently uses",
    "uses accurately",
    "very good command",
    "excellent command",
    "consistent progress",
    "proficient",
    "strong command",
    "excelente",
    "excepcional",
    "muito forte",
    "domínio excelente",
    "domina",
    "utiliza com confiança",
    "utiliza correctamente",
    "progresso consistente",
    "bom domínio"
];


const negativeExpressions = [
    "struggles significantly",
    "very weak",
    "has difficulty",
    "has difficulties",
    "needs considerable support",
    "limited ability",
    "poor understanding",
    "struggles with",
    "finds it difficult",
    "requires significant improvement",
    "weak command",
    "has not yet developed",
    "not yet able",
    "dificuldades significativas",
    "muito fraco",
    "tem dificuldade",
    "tem dificuldades",
    "necessita de apoio significativo",
    "compreensão limitada",
    "apresenta dificuldades",
    "precisa de melhorar significativamente",
    "ainda não consegue"
];


const improvementExpressions = [
    "needs to improve",
    "needs improvement",
    "would benefit from",
    "should develop",
    "should improve",
    "needs further development",
    "requires further practice",
    "areas for improvement",
    "area for improvement",
    "could improve",
    "needs to work on",
    "should focus on",
    "would benefit from further",
    "continues to need support",
    "precisa de melhorar",
    "necessita de melhorar",
    "deve desenvolver",
    "deve melhorar",
    "beneficiaria de",
    "áreas a melhorar",
    "aspectos a melhorar",
    "necessita de mais prática",
    "deve concentrar-se",
    "deve continuar a desenvolver",
    "precisa de trabalhar"
];


const attendanceKeywords = [
    "attendance",
    "attended",
    "absent",
    "absence",
    "absences",
    "missed classes",
    "missed lessons",
    "classes attended",
    "attendance rate",
    "presença",
    "assiduidade",
    "faltas",
    "faltou",
    "faltas às aulas",
    "aulas frequentadas",
    "frequência"
];


const vagueExpressions = [
    "good student",
    "very good student",
    "excellent student",
    "good progress",
    "very good progress",
    "doing well",
    "is doing well",
    "good performance",
    "very good performance",
    "great student",
    "bom aluno",
    "boa aluna",
    "bom progresso",
    "bom desempenho",
    "excelente aluno",
    "excelente aluna",
    "está a evoluir bem",
    "está bem"
];


/* =========================================================
   UTILITIES
   ========================================================= */

function normalise(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

}


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


function countWords(text) {

    return text.trim()
        ? text.trim().split(/\s+/).length
        : 0;

}


function getParagraphs(text) {

    return text
        .trim()
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.trim())
        .filter(Boolean);

}


function formatPercentage(value) {

    return `${value.toFixed(1)}%`;

}


function getLanguage() {

    return document.getElementById("report-language").value;

}


function addFinding(type, title, message) {

    const icons = {
        success: "✓",
        warning: "!",
        error: "×"
    };

    const finding = document.createElement("div");

    finding.className = `finding ${type}`;

    finding.innerHTML = `
        <div class="finding-icon">${icons[type]}</div>

        <div class="finding-content">
            <strong>${escapeHTML(title)}</strong>
            <p>${escapeHTML(message)}</p>
        </div>
    `;

    findingsList.appendChild(finding);

}


/* =========================================================
   ATTENDANCE CALCULATION
   ========================================================= */

function getAttendance() {

    const total = Number(totalClassesInput.value);
    const attended = Number(attendedClassesInput.value);

    if (
        totalClassesInput.value === "" ||
        attendedClassesInput.value === "" ||
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total < 0 ||
        attended < 0 ||
        attended > total ||
        total === 0
    ) {

        return null;

    }

    const missed = total - attended;

    const percentage = (attended / total) * 100;

    return {
        total,
        attended,
        missed,
        percentage
    };

}


function updateAttendanceDisplay() {

    const attendance = getAttendance();

    if (!attendance) {

        attendancePercentage.textContent = "—";
        attendanceAttended.textContent = "—";
        attendanceMissed.textContent = "—";

        attendanceSummary.classList.add("invalid");

        return;

    }

    attendanceSummary.classList.remove("invalid");

    attendancePercentage.textContent =
        formatPercentage(attendance.percentage);

    attendanceAttended.textContent =
        attendance.attended;

    attendanceMissed.textContent =
        attendance.missed;

}


totalClassesInput.addEventListener("input", updateAttendanceDisplay);

attendedClassesInput.addEventListener("input", updateAttendanceDisplay);


/* =========================================================
   SCORE CALCULATION
   ========================================================= */

function getScores() {

    const scores = {};

    for (const key in scoreInputs) {

        const input = scoreInputs[key];

        if (input.value === "") {
            return null;
        }

        const value = Number(input.value);

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value > 5 ||
            value * 2 !== Math.round(value * 2)
        ) {

            return null;

        }

        scores[key] = value;

    }

    const total = Object.values(scores)
        .reduce((sum, value) => sum + value, 0);

    return {
        ...scores,
        total,
        percentage: (total / 20) * 100
    };

}


function updateScoreDisplay() {

    const scores = getScores();

    if (!scores) {

        scoreTotal.textContent = "— / 20";
        scorePercentage.textContent = "—";

        return;

    }

    scoreTotal.textContent = `${scores.total} / 20`;

    scorePercentage.textContent =
        formatPercentage(scores.percentage);

}


Object.values(scoreInputs).forEach(input => {

    input.addEventListener("input", updateScoreDisplay);

});


/* =========================================================
   WORD COUNT
   ========================================================= */

existingReport.addEventListener("input", () => {

    const words = countWords(existingReport.value);

    document.getElementById("word-count").textContent =
        `${words} ${words === 1 ? "word" : "words"}`;

});


/* =========================================================
   BASIC SAFE TEXT CORRECTIONS
   ========================================================= */
/* =========================================================
   REPORT IMPROVEMENTS
   Conservative corrections and wording improvements
   ========================================================= */

function applySafeCorrections(text) {

    let corrected = text;

    const changes = [];

    function replace(pattern, replacement, description) {

        if (pattern.test(corrected)) {

            corrected = corrected.replace(pattern, replacement);

            changes.push(description);

        }

    }


    /* -----------------------------------------
       BASIC FORMATTING
       ----------------------------------------- */

    replace(
        /[ \t]{2,}/g,
        " ",
        "Removed unnecessary repeated spaces."
    );

    replace(
        /[ \t]+([,.;!?])/g,
        "$1",
        "Corrected spacing before punctuation."
    );

    replace(
        /([,;:!?])([A-Za-zÀ-ÿ])/g,
        "$1 $2",
        "Corrected spacing after punctuation."
    );

    replace(
        /([.!?])([A-Za-zÀ-ÿ])/g,
        "$1 $2",
        "Corrected spacing between sentences."
    );

    replace(
        /,{2,}/g,
        ",",
        "Corrected repeated commas."
    );

    replace(
        /([!?]){2,}/g,
        "$1",
        "Corrected repeated punctuation."
    );


    /* -----------------------------------------
       ENGLISH: WORDING IMPROVEMENTS
       ----------------------------------------- */

    if (getLanguage() === "en") {

        replace(
            /\bin order to\b/gi,
            "to",
            "Simplified unnecessarily long expressions."
        );

        replace(
            /\bhas a good understanding of\b/gi,
            "demonstrates a good understanding of",
            "Improved the wording of the student's demonstrated understanding."
        );

        replace(
            /\bhas a very good understanding of\b/gi,
            "demonstrates a very good understanding of",
            "Improved the wording of the student's demonstrated understanding."
        );

        replace(
            /\bis able to\b/gi,
            "can",
            "Made unnecessarily wordy expressions more concise."
        );

        replace(
            /\bneeds to improve on\b/gi,
            "needs to improve",
            "Corrected an unnecessarily wordy expression."
        );

        replace(
            /\bhas shown improvements in\b/gi,
            "has made progress in",
            "Improved the wording describing student progress."
        );

        replace(
            /\bhas shown improvement in\b/gi,
            "has made progress in",
            "Improved the wording describing student progress."
        );

        replace(
            /\bhas been improving in\b/gi,
            "has been making progress in",
            "Improved the wording describing student progress."
        );

        replace(
            /\bmake more efforts\b/gi,
            "make greater efforts",
            "Corrected an unnatural expression."
        );

        replace(
            /\bmore better\b/gi,
            "better",
            "Corrected a comparative expression."
        );

        replace(
            /\bvery much better\b/gi,
            "considerably better",
            "Improved an unnecessarily informal expression."
        );

        replace(
            /\ba lot of difficulties\b/gi,
            "several difficulties",
            "Improved the wording of a description of difficulties."
        );

        replace(
            /\bhas difficulties with\b/gi,
            "experiences difficulties with",
            "Improved the wording of a description of difficulties."
        );

    }


    /* -----------------------------------------
       PORTUGUESE: WORDING IMPROVEMENTS
       ----------------------------------------- */

    if (getLanguage() === "pt") {

        replace(
            /\btem vindo a melhorar em\b/gi,
            "tem demonstrado progressos em",
            "Melhorou a expressão utilizada para descrever a evolução do aluno."
        );

        replace(
            /\btem mostrado melhorias em\b/gi,
            "tem demonstrado progressos em",
            "Melhorou a expressão utilizada para descrever a evolução do aluno."
        );

        replace(
            /\bprecisa melhorar\b/gi,
            "precisa de melhorar",
            "Corrigiu uma construção gramatical."
        );

        replace(
            /\btem dificuldades em conseguir\b/gi,
            "tem dificuldades em",
            "Simplificou uma expressão desnecessariamente longa."
        );

        replace(
            /\bde forma muito boa\b/gi,
            "de forma satisfatória",
            "Melhorou uma expressão pouco natural."
        );

        replace(
            /\bmais melhor\b/gi,
            "melhor",
            "Corrigiu uma construção comparativa."
        );

    }


    /* -----------------------------------------
       SENTENCE CAPITALISATION
       ----------------------------------------- */

    corrected = corrected.replace(
        /(^|[.!?]\s+)([a-zà-ÿ])/g,
        (match, beginning, letter) => {
            return beginning + letter.toUpperCase();
        }
    );


    corrected = corrected.trim();


    return {
        text: corrected,
        changes
    };

}

/* =========================================================
   CATEGORY ANALYSIS
   ========================================================= */

function findCategoryMentions(text) {

    const normalised = normalise(text);

    const results = {};

    for (const key in categories) {

        const category = categories[key];

        const matches = category.keywords.filter(keyword => {

            const expression = new RegExp(
                `\\b${normalise(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
                "i"
            );

            return expression.test(normalised);

        });

        results[key] = {
            mentioned: matches.length > 0,
            matches
        };

    }

    return results;

}


/* =========================================================
   SCORE AND LANGUAGE CROSS-CHECK
   ========================================================= */

function analyseScoreLanguage(text, scores) {

    const findings = [];

    const normalised = normalise(text);

    for (const key in categories) {

        const category = categories[key];

        const mentions = category.keywords
            .map(keyword => normalise(keyword))
            .filter(keyword => normalised.includes(keyword));

        if (!mentions.length) {
            continue;
        }

        let positiveFound = false;
        let negativeFound = false;

        for (const keyword of mentions) {

            const position = normalised.indexOf(keyword);

            const start = Math.max(0, position - 120);
            const end = Math.min(
                normalised.length,
                position + keyword.length + 180
            );

            const context = normalised.slice(start, end);

            if (
                positiveExpressions.some(expression =>
                    context.includes(normalise(expression))
                )
            ) {

                positiveFound = true;

            }

            if (
                negativeExpressions.some(expression =>
                    context.includes(normalise(expression))
                )
            ) {

                negativeFound = true;

            }

        }


        const score = scores[key];


        if (score <= 2 && positiveFound) {

            findings.push({

                type: "warning",

                title: `${category.label}: possible discrepancy`,

                message:
                    `The score is ${score}/5, but the report contains strongly positive wording about this area. Please verify that the assessment and description accurately reflect the student's performance.`

            });

        }


        if (score >= 4 && negativeFound) {

            findings.push({

                type: "warning",

                title: `${category.label}: possible discrepancy`,

                message:
                    `The score is ${score}/5, but the report contains strongly negative wording about this area. Please verify the assessment and the context of the description.`

            });

        }

    }

    return findings;

}


/* =========================================================
   IMPROVEMENT ANALYSIS
   ========================================================= */

function hasImprovement(text) {

    const normalised = normalise(text);

    return improvementExpressions.some(expression => {

        return normalised.includes(normalise(expression));

    });

}


/* =========================================================
   ATTENDANCE CROSS-CHECK
   ========================================================= */

function analyseAttendance(text, attendance) {

    const findings = [];

    const normalised = normalise(text);

    const mentionsAttendance = attendanceKeywords.some(keyword => {

        return normalised.includes(normalise(keyword));

    });


    /*
       Check numerical attendance statements.

       Examples:
       attended 8 out of 10 classes
       attended 8 of 10 classes
       8/10 classes attended
       attended 8 classes
       2 absences
       20% attendance
    */

    const numericalPatterns = [

        {
            regex: /(?:attended|frequentou|assistiu)\s+(\d+)\s+(?:out of|of|de)\s+(\d+)\s+(?:classes|lessons|aulas)/gi,
            attendedGroup: 1,
            totalGroup: 2
        },

        {
            regex: /(\d+)\s*\/\s*(\d+)\s+(?:classes|lessons|aulas)?\s*(?:attended|frequentadas|frequentou)/gi,
            attendedGroup: 1,
            totalGroup: 2
        }

    ];


    let numericalStatementFound = false;


    numericalPatterns.forEach(pattern => {

        let match;

        while ((match = pattern.regex.exec(text)) !== null) {

            numericalStatementFound = true;

            const reportedAttended = Number(
                match[pattern.attendedGroup]
            );

            const reportedTotal = Number(
                match[pattern.totalGroup]
            );


            if (
                reportedAttended !== attendance.attended ||
                reportedTotal !== attendance.total
            ) {

                findings.push({

                    type: "error",

                    title: "Attendance figures do not match",

                    message:
                        `The report states ${reportedAttended} attended classes out of ${reportedTotal}, but the recorded figures are ${attendance.attended} out of ${attendance.total}. Please correct the report or verify the attendance record.`

                });

            }

        }

    });


    /*
       Check number of absences.
    */

    const absencePattern =
        /(\d+)\s+(?:absences|absence|absent classes|missed classes|faltas|faltas as aulas)/gi;

    let absenceMatch;

    while ((absenceMatch = absencePattern.exec(normalised)) !== null) {

        const reportedAbsences = Number(absenceMatch[1]);

        if (reportedAbsences !== attendance.missed) {

            findings.push({

                type: "error",

                title: "Absence figures do not match",

                message:
                    `The report mentions ${reportedAbsences} absences, but the attendance record shows ${attendance.missed}. Please verify the figures.`

            });

        }

    }


    /*
       Check attendance percentages.
    */

    const percentagePattern =
        /(?:attendance|presenca|assiduidade)\s*(?:rate|percentage|taxa)?\s*(?:of|de|:)?\s*(\d+(?:[.,]\d+)?)\s*%/gi;

    let percentageMatch;

    while ((percentageMatch = percentagePattern.exec(normalised)) !== null) {

        const reportedPercentage = Number(
            percentageMatch[1].replace(",", ".")
        );

        if (Math.abs(reportedPercentage - attendance.percentage) > 1.1) {

            findings.push({

                type: "error",

                title: "Attendance percentage does not match",

                message:
                    `The report states ${reportedPercentage}%, but the calculated attendance rate is ${formatPercentage(attendance.percentage)}.`

            });

        }

    }


    /*
       Check broad claims such as all classes attended.
    */

    const allClassesExpressions = [
        "attended all classes",
        "attended every class",
        "present for every class",
        "never missed a class",
        "no absences",
        "frequentou todas as aulas",
        "esteve presente em todas as aulas",
        "nao teve faltas",
        "sem faltas"
    ];


    const claimsAllClasses = allClassesExpressions.some(expression => {

        return normalised.includes(normalise(expression));

    });


    if (claimsAllClasses && attendance.missed > 0) {

        findings.push({

            type: "error",

            title: "Attendance description may be incorrect",

            message:
                `The report suggests that the student attended every class, but the attendance record shows ${attendance.missed} missed classes.`

        });

    }


    /*
       Check qualitative attendance descriptions.
    */

    const positiveAttendance = [
        "excellent attendance",
        "perfect attendance",
        "very high attendance",
        "excellent attendance record",
        "assiduidade excelente",
        "assiduidade exemplar",
        "presenca perfeita"
    ];


    const negativeAttendance = [
        "poor attendance",
        "irregular attendance",
        "low attendance",
        "frequent absences",
        "poor attendance record",
        "fraca assiduidade",
        "assiduidade irregular",
        "muitas faltas",
        "faltas frequentes"
    ];


    const positiveAttendanceFound = positiveAttendance.some(expression =>
        normalised.includes(normalise(expression))
    );


    const negativeAttendanceFound = negativeAttendance.some(expression =>
        normalised.includes(normalise(expression))
    );


    if (
        positiveAttendanceFound &&
        attendance.percentage < 75
    ) {

        findings.push({

            type: "warning",

            title: "Attendance wording requires verification",

            message:
                `The report describes attendance very positively, but the calculated attendance rate is ${formatPercentage(attendance.percentage)}. Please review the wording.`

        });

    }


    if (
        negativeAttendanceFound &&
        attendance.percentage >= 90
    ) {

        findings.push({

            type: "warning",

            title: "Attendance wording requires verification",

            message:
                `The report describes attendance negatively, but the calculated attendance rate is ${formatPercentage(attendance.percentage)}. Please review the wording.`

        });

    }


    if (!mentionsAttendance) {

        findings.push({

            type: "warning",

            title: "Attendance is not mentioned",

            message:
                `The report does not explicitly mention attendance. The student attended ${attendance.attended} of ${attendance.total} classes (${formatPercentage(attendance.percentage)}).`

        });

    }


    if (
        !numericalStatementFound &&
        mentionsAttendance
    ) {

        findings.push({

            type: "warning",

            title: "Attendance figures were not explicitly verified",

            message:
                "The report mentions attendance, but no clear attended/total class figures were identified. Please verify any attendance statement manually."

        });

    }


    return findings;

}


/* =========================================================
   GENERAL REPORT QUALITY CHECKS
   ========================================================= */

function analyseReportQuality(text) {

    const findings = [];

    const paragraphs = getParagraphs(text);

    const words = countWords(text);

    const normalised = normalise(text);


    /* Word count */

    if (words < 35) {

        findings.push({

            type: "warning",

            title: "Report may be too short",

            message:
                "The report contains fewer than 35 words. Check whether it provides enough information about the student's development."

        });

    }


    if (words > 180) {

        findings.push({

            type: "warning",

            title: "Report may be too long",

            message:
                "The report contains more than 180 words. Consider making it more concise while preserving the important information."

        });

    }


    /* Paragraph structure */

    if (paragraphs.length !== 2) {

        findings.push({

            type: "warning",

            title: "Paragraph structure",

            message:
                `The report currently contains ${paragraphs.length} paragraph(s). The recommended format is two short paragraphs: progress and strengths, followed by areas for improvement.`

        });

    }


    /* Improvement section */

    if (!hasImprovement(text)) {

        findings.push({

            type: "warning",

            title: "Area for improvement not clearly identified",

            message:
                "The report does not contain a clearly identifiable development need or area for improvement. The teacher should add a genuine observation before approval. The system will not invent one."

        });

    }


    /* Vague expressions */

    const vagueFound = vagueExpressions.filter(expression => {

        return normalised.includes(normalise(expression));

    });


    if (vagueFound.length > 0) {

        findings.push({

            type: "warning",

            title: "General descriptions detected",

            message:
                `The report contains broad expressions such as "${vagueFound[0]}". Consider adding a specific observation about the student's language development to support the description.`

        });

    }


    /* Activity-focused report */

    const activityWords = [
        "we studied",
        "we covered",
        "we learned about",
        "the class studied",
        "the lessons covered",
        "we practised",
        "we practiced",
        "estudamos",
        "abordamos",
        "aprendemos",
        "as aulas abordaram",
        "trabalhamos"
    ];


    const activityCount = activityWords.filter(word => {

        return normalised.includes(normalise(word));

    }).length;


    if (activityCount >= 2) {

        findings.push({

            type: "warning",

            title: "Report may focus too much on lesson content",

            message:
                "Several expressions describe what was covered in class. Ensure that the report explains what the student learned, understood or can now do, rather than simply listing lesson topics."

        });

    }


    /* Repeated sentences */

    const sentences = text
        .split(/[.!?]+/)
        .map(sentence => normalise(sentence.trim()))
        .filter(sentence => sentence.length > 15);


    const duplicates = sentences.filter((sentence, index) => {

        return sentences.indexOf(sentence) !== index;

    });


    if (duplicates.length > 0) {

        findings.push({

            type: "warning",

            title: "Repeated wording detected",

            message:
                "The report appears to repeat at least one sentence or substantial phrase. Review it to avoid unnecessary repetition."

        });

    }


    return findings;

}


/* =========================================================
   CATEGORY COVERAGE
   ========================================================= */

function analyseCategoryCoverage(text) {

    const mentions = findCategoryMentions(text);

    const findings = [];

    for (const key in categories) {

        if (!mentions[key].mentioned) {

            findings.push({

                type: "warning",

                title: `${categories[key].label} not explicitly addressed`,

                message:
                    `The report does not clearly mention ${categories[key].label.toLowerCase()}. This is not automatically an inconsistency, but the teacher may wish to include a relevant observation.`

            });

        }

    }

    return findings;

}


/* =========================================================
   ATTENDANCE SENTENCE
   ========================================================= */

function createAttendanceSentence(attendance, language) {

    if (language === "pt") {

        return `O aluno frequentou ${attendance.attended} das ${attendance.total} aulas previstas durante o mês, correspondendo a uma assiduidade de ${formatPercentage(attendance.percentage)}.`;

    }

    return `The student attended ${attendance.attended} out of ${attendance.total} scheduled classes during the month, representing an attendance rate of ${formatPercentage(attendance.percentage)}.`;

}


/* =========================================================
   PREPARE FINAL REPORT
   ========================================================= */

function prepareFinalReport(text, attendance, language) {

    const correction = applySafeCorrections(text);

    let report = correction.text;

    const includeAttendance =
        document.getElementById("include-attendance").checked;


    const paragraphs = getParagraphs(report);

    /*
       Attendance information is factual and calculated from the
       teacher's attendance record.

       It is added only when the report has exactly two paragraphs
       and does not already mention attendance.
    */

    const normalised = normalise(report);

    const alreadyMentionsAttendance = attendanceKeywords.some(keyword => {

        return normalised.includes(normalise(keyword));

    });


    if (
        includeAttendance &&
        !alreadyMentionsAttendance &&
        paragraphs.length === 2
    ) {

        const attendanceSentence =
            createAttendanceSentence(attendance, language);

        paragraphs[0] =
            `${paragraphs[0]} ${attendanceSentence}`;

        report = paragraphs.join("\n\n");

    }


    return {
        report,
        changes: correction.changes
    };

}


/* =========================================================
   DISPLAY OVERVIEW
   ========================================================= */

function displayOverview(student, attendance, scores) {

    const month = new Date(`${student.month}-01T12:00:00`)
        .toLocaleDateString(
            getLanguage() === "pt" ? "pt-PT" : "en-GB",
            {
                month: "long",
                year: "numeric"
            }
        );


    const items = [

        ["Student", student.name],

        ["Reporting Month", month],

        ["English Level", student.level],

        ["Attendance", formatPercentage(attendance.percentage)],

        ["Classes Attended", `${attendance.attended}/${attendance.total}`],

        ["Classes Missed", attendance.missed],

        ["Assessment", `${scores.total}/20`],

        ["Assessment Percentage", formatPercentage(scores.percentage)]

    ];


    studentOverview.innerHTML = items.map(item => {

        return `
            <div class="overview-item">
                <span>${escapeHTML(item[0])}</span>
                <strong>${escapeHTML(item[1])}</strong>
            </div>
        `;

    }).join("");

}


/* =========================================================
   DISPLAY SCORES
   ========================================================= */

function displayScoreBreakdown(scores) {

    scoreBreakdown.innerHTML = "";

    for (const key in categories) {

        const score = scores[key];

        const percentage = (score / 5) * 100;

        const item = document.createElement("div");

        item.className = "breakdown-item";

        item.innerHTML = `

            <div class="breakdown-top">

                <span>${escapeHTML(categories[key].label)}</span>

                <span>${score}/5</span>

            </div>

            <div class="progress-track">

                <div
                    class="progress-fill"
                    style="width:${percentage}%"
                ></div>

            </div>

        `;

        scoreBreakdown.appendChild(item);

    }

}


/* =========================================================
   FULL ANALYSIS
   ========================================================= */

function analyseReport(student, attendance, scores, report) {

    findingsList.innerHTML = "";


    const qualityFindings =
        analyseReportQuality(report);


   
    const scoreFindings =
        analyseScoreLanguage(report, scores);


    const attendanceFindings =
        analyseAttendance(report, attendance);


   const allFindings = [

    ...qualityFindings,

    ...scoreFindings,

    ...attendanceFindings

];


    if (allFindings.length === 0) {

        addFinding(
            "success",
            "No issues identified by the automated checks",
            "The report passed the available structural and consistency checks. The teacher should still review its content before approval."
        );

    } else {

        allFindings.forEach(finding => {

            addFinding(
                finding.type,
                finding.title,
                finding.message
            );

        });

    }


    const errors = allFindings.filter(
        finding => finding.type === "error"
    ).length;


    const warnings = allFindings.filter(
        finding => finding.type === "warning"
    ).length;


    const status = document.getElementById("analysis-status");


    if (errors > 0) {

        status.textContent = "Verification required";

        status.style.background = "var(--danger-bg)";
        status.style.color = "var(--danger)";

    } else if (warnings > 0) {

        status.textContent = "Teacher review recommended";

        status.style.background = "var(--warning-bg)";
        status.style.color = "var(--warning)";

    } else {

        status.textContent = "Checks completed";

        status.style.background = "var(--success-bg)";
        status.style.color = "var(--success)";

    }


    return allFindings;

}


/* =========================================================
   FORM SUBMISSION
   ========================================================= */

form.addEventListener("submit", event => {

    event.preventDefault();


    const student = {

        name: document.getElementById("student-name").value.trim(),

        month: document.getElementById("report-month").value,

        level: document.getElementById("english-level").value

    };


    const attendance = getAttendance();

    const scores = getScores();

    const report = existingReport.value.trim();


    if (!student.name || !student.month || !student.level) {

        alert("Please complete all student information.");

        return;

    }


    if (!attendance) {

        alert(
            "Please enter valid attendance figures. The number of classes attended cannot exceed the total number of classes."
        );

        return;

    }


    if (!scores) {

        alert(
            "Please enter valid scores for all four assessment categories. Scores must be between 0 and 5, using increments of 0.5."
        );

        return;

    }


    if (!report) {

        alert("Please paste the teacher's existing report.");

        return;

    }


    const findings = analyseReport(
        student,
        attendance,
        scores,
        report
    );


    displayOverview(student, attendance, scores);

    displayScoreBreakdown(scores);


    const prepared = prepareFinalReport(
        report,
        attendance,
        getLanguage()
    );


    finalReport.value = prepared.report;

    reportState.textContent = "Draft";

    approvalMessage.classList.add("hidden");


    if (prepared.changes.length > 0) {

        addFinding(
            "success",
            "Basic writing corrections applied",
            prepared.changes.join(" ")
        );

    }


    if (
        prepared.report === report &&
        findings.length === 0
    ) {

        addFinding(
            "success",
            "Original report preserved",
            "The report passed the available checks. No unnecessary rewriting was applied."
        );

    }


    analysisSection.classList.remove("hidden");


    analysisSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


/* =========================================================
   COPY REPORT
   ========================================================= */

document.getElementById("copy-report-btn")
    .addEventListener("click", async () => {

        const text = finalReport.value.trim();

        if (!text) {
            alert("There is no report to copy.");
            return;
        }

        try {

            await navigator.clipboard.writeText(text);

            alert("Report copied successfully.");

        } catch (error) {

            finalReport.select();

            document.execCommand("copy");

            alert("Report copied.");

        }

    });


/* =========================================================
   DOWNLOAD TXT
   ========================================================= */

document.getElementById("download-report-btn")
    .addEventListener("click", () => {

        const text = finalReport.value.trim();

        if (!text) {
            alert("There is no report to download.");
            return;
        }


        const name = document
            .getElementById("student-name")
            .value.trim()
            .replace(/[^a-z0-9-_]/gi, "_");


        const month = document
            .getElementById("report-month")
            .value;


        const blob = new Blob(
            [text],
            { type: "text/plain;charset=utf-8" }
        );


        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = `${name}_${month}_Monthly_Report.txt`;

        link.click();

        URL.revokeObjectURL(url);

    });


/* =========================================================
   PRINT / PDF
   ========================================================= */

document.getElementById("print-report-btn")
    .addEventListener("click", () => {

        if (!finalReport.value.trim()) {

            alert("There is no report to print.");

            return;

        }

        window.print();

    });


/* =========================================================
   APPROVE REPORT
   ========================================================= */

document.getElementById("approve-report-btn")
    .addEventListener("click", () => {

        const report = finalReport.value.trim();

        if (!report) {

            alert("There is no report to approve.");

            return;

        }


        const confirmation = confirm(
            "Have you reviewed the report, verified the assessment and attendance information, and confirmed that all statements are accurate?"
        );


        if (!confirmation) {
            return;
        }


        reportState.textContent = "Approved";

        approvalMessage.textContent =
            "Report approved by the teacher. You can now save or download it.";

        approvalMessage.classList.remove("hidden");

    });


/* =========================================================
   REPORT HISTORY - LOCAL STORAGE
   ========================================================= */

const STORAGE_KEY = "poliglotaMonthlyReports";


function getSavedReports() {

    try {

        return JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        ) || [];

    } catch {

        return [];

    }

}


function saveReports(reports) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(reports)
    );

}


/* =========================================================
   SAVE CURRENT REPORT
   ========================================================= */

document.getElementById("save-report-btn")
    .addEventListener("click", () => {

        const studentName = document
            .getElementById("student-name")
            .value.trim();


        const month = document
            .getElementById("report-month")
            .value;


        const report = finalReport.value.trim();


        if (!studentName || !month || !report) {

            alert("Please complete the report before saving.");

            return;

        }


        const attendance = getAttendance();

        const scores = getScores();


        if (!attendance || !scores) {

            alert("Please verify the assessment and attendance details.");

            return;

        }


        const reports = getSavedReports();


        const existingIndex = reports.findIndex(item => {

            return (
                item.name.toLowerCase() === studentName.toLowerCase() &&
                item.month === month
            );

        });


        const record = {

            id: Date.now(),

            name: studentName,

            month,

            level: document.getElementById("english-level").value,

            language: getLanguage(),

            attendance,

            scores,

            report,

            approved: reportState.textContent === "Approved",

            savedAt: new Date().toISOString()

        };


        if (existingIndex >= 0) {

            const replace = confirm(
                "A report for this student and month already exists. Replace it?"
            );

            if (!replace) {
                return;
            }

            reports[existingIndex] = record;

        } else {

            reports.push(record);

        }


        saveReports(reports);

        displayHistory();

        alert("Report saved successfully.");

    });


/* =========================================================
   DISPLAY HISTORY
   ========================================================= */

function displayHistory(search = "") {

    const reports = getSavedReports();

    const historyList = document.getElementById("history-list");


    const filtered = reports.filter(item => {

        const searchable = normalise(
            `${item.name} ${item.month}`
        );

        return searchable.includes(normalise(search));

    });


    if (filtered.length === 0) {

        historyList.innerHTML = `
            <div class="empty-history">
                No saved reports found.
            </div>
        `;

        return;

    }


    historyList.innerHTML = filtered
        .sort((a, b) => b.month.localeCompare(a.month))
        .map(item => {

            return `

                <div class="history-item">

                    <div>

                        <h4>${escapeHTML(item.name)}</h4>

                        <p>
                            ${escapeHTML(item.month)}
                            · ${escapeHTML(item.level)}
                            · ${item.scores.total}/20
                            · ${item.attendance.attended}/${item.attendance.total} classes
                            ${item.approved ? " · Approved" : " · Draft"}
                        </p>

                    </div>


                    <div class="history-buttons">

                        <button
                            type="button"
                            onclick="loadSavedReport(${item.id})"
                        >
                            Open
                        </button>

                        <button
                            type="button"
                            onclick="deleteSavedReport(${item.id})"
                        >
                            Delete
                        </button>

                    </div>

                </div>

            `;

        }).join("");

}


/* =========================================================
   LOAD SAVED REPORT
   ========================================================= */

window.loadSavedReport = function(id) {

    const reports = getSavedReports();

    const item = reports.find(report => report.id === id);

    if (!item) {
        return;
    }


    document.getElementById("student-name").value = item.name;

    document.getElementById("report-month").value = item.month;

    document.getElementById("english-level").value = item.level;

    document.getElementById("report-language").value =
        item.language || "en";


    totalClassesInput.value = item.attendance.total;

    attendedClassesInput.value = item.attendance.attended;


    scoreInputs.vocabulary.value = item.scores.vocabulary;

    scoreInputs.listening.value = item.scores.listening;

    scoreInputs.reading.value = item.scores.reading;

    scoreInputs.engagement.value = item.scores.engagement;


    finalReport.value = item.report;

    reportState.textContent = item.approved
        ? "Approved"
        : "Draft";


    updateAttendanceDisplay();

    updateScoreDisplay();


    analysisSection.classList.remove("hidden");

    finalReport.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

};


/* =========================================================
   DELETE SAVED REPORT
   ========================================================= */

window.deleteSavedReport = function(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this saved report?"
    );

    if (!confirmation) {
        return;
    }


    const reports = getSavedReports().filter(
        report => report.id !== id
    );


    saveReports(reports);

    displayHistory();

};


/* =========================================================
   SEARCH HISTORY
   ========================================================= */

document.getElementById("history-search")
    .addEventListener("input", event => {

        displayHistory(event.target.value);

    });


/* =========================================================
   FORM RESET
   ========================================================= */

form.addEventListener("reset", () => {

    setTimeout(() => {

        updateAttendanceDisplay();

        updateScoreDisplay();

        document.getElementById("word-count").textContent =
            "0 words";

        analysisSection.classList.add("hidden");

        finalReport.value = "";

    }, 0);

});


/* =========================================================
   INITIALISE
   ========================================================= */

updateAttendanceDisplay();

updateScoreDisplay();

displayHistory();
