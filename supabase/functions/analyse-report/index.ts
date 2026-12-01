/* =====================================================
   ACADEMIA POLIGLOTA
   MONTHLY REPORT ASSISTANT

   AI LANGUAGE ANALYSIS ENGINE

   OpenAI Responses API
   Supabase Edge Function
   ===================================================== */


const corsHeaders = {

    "Access-Control-Allow-Origin": "*",

    "Access-Control-Allow-Headers":

        "authorization, x-client-info, apikey, content-type",

    "Access-Control-Allow-Methods": "POST, OPTIONS"

};



/* =====================================================
   REPORT OUTPUT SCHEMA
   ===================================================== */


const reportSchema = {

    type: "object",

    additionalProperties: false,

    properties: {

        assessment: {

            type: "string",

            enum: [

                "good",

                "minor",

                "revision",

                "incomplete"

            ]

        },


        assessment_message: {

            type: "string"

        },


        checks: {

            type: "array",

            items: {

                type: "object",

                additionalProperties: false,

                properties: {

                    name: {

                        type: "string"

                    },

                    status: {

                        type: "string",

                        enum: ["pass", "attention"]

                    },

                    explanation: {

                        type: "string"

                    }

                },

                required: [

                    "name",

                    "status",

                    "explanation"

                ]

            }

        },


        feedback: {

            type: "array",

            items: {

                type: "string"

            }

        },


        suggestions: {

            type: "array",

            items: {

                type: "string"

            }

        },


        evidence: {

            type: "array",

            items: {

                type: "object",

                additionalProperties: false,

                properties: {

                    claim: {

                        type: "string"

                    },

                    source_quote: {

                        type: "string"

                    },

                    explanation: {

                        type: "string"

                    }

                },

                required: [

                    "claim",

                    "source_quote",

                    "explanation"

                ]

            }

        },


        changes_made: {

            type: "boolean"

        },


        final_report: {

            type: "string"

        }

    },


    required: [

        "assessment",

        "assessment_message",

        "checks",

        "feedback",

        "suggestions",

        "evidence",

        "changes_made",

        "final_report"

    ]

};



/* =====================================================
   LANGUAGE STANDARDS
   ===================================================== */


function getLanguageName(language: string) {

    return language === "pt"

        ? "Angolan Portuguese (Português de Angola)"

        : "British English (United Kingdom)";

}



/* =====================================================
   SYSTEM INSTRUCTIONS
   ===================================================== */


function getSystemInstructions(language: string) {

    const languageName = getLanguageName(language);


    return `

You are the official Monthly Report Analysis Assistant
for Academia Poliglota, an English language academy
based in Angola.


YOUR ROLE

Analyse, validate, evaluate and improve monthly
student performance reports intended for:

1. Corporate clients.
2. Students themselves.
3. Internal academic management.


LANGUAGE REQUIREMENTS

The final report, assessment, feedback and suggestions
must be written exclusively in:

${languageName}.


If the language is English:

- Use British English spelling.
- Use British English grammar.
- Use British English vocabulary.
- Maintain professional educational terminology.
- Avoid American spelling and expressions.


If the language is Portuguese:

- Use Portuguese as used in Angola.
- Avoid Brazilian Portuguese vocabulary and expressions.
- Maintain formal, natural and professional Angolan Portuguese.
- Prefer terminology appropriate to the Angolan educational
  and corporate environment.


OFFICIAL REPORTING GUIDELINES


PURPOSE

Monthly reports must provide an objective overview
of the student's development during the reporting month.


REQUIRED STRUCTURE

The final report must contain exactly two paragraphs.


PARAGRAPH ONE: PROGRESS AND STRENGTHS

Include relevant information about:

- Overall progress.
- Language development.
- Understanding and application.
- Confidence and communication.
- Demonstrated strengths.


PARAGRAPH TWO: AREAS FOR IMPROVEMENT

Include relevant information about:

- Skills requiring further development.
- Specific language difficulties.
- Constructive recommendations.
- Appropriate practice strategies.


MANDATORY REPORTING RULES


1. Never invent student achievements.

2. Never invent student weaknesses.

3. Never invent attendance or participation records.

4. Never assume improvement without evidence.

5. Never assume confidence or motivation.

6. Never introduce language skills that the teacher
   did not mention.

7. Never invent specific recommendations.

8. Every statement about the student's performance
   must be supported by the teacher's information.

9. Every report must include at least one genuine
   area for improvement.

10. Reports must be professional, objective and concise.

11. Evaluate performance rather than describing lesson content.

12. Avoid exaggerated or subjective expressions.

13. Reports must be understandable to students and
    appropriate for corporate clients.


CRITICAL RULE: DO NOT OVER-EDIT


An already excellent report must remain unchanged.

Do not rewrite sentences simply to make them sound
different.

Do not replace correct expressions with unnecessary
synonyms.

Do not change the teacher's writing style unless there
is a genuine reason.

If the original report is already professional,
grammatically correct, sufficiently informative and
compliant with the guidelines:

- Set assessment to "good".
- Set changes_made to false.
- Return the original report in final_report,
  preserving its wording.
- Set suggestions to an empty array.
- Explain that no changes are necessary.


ANALYSIS WORKFLOW


STEP 1: ANALYSE

Understand the meaning of the original information.

Identify the actual observations about the student.

Distinguish between demonstrated performance,
teacher opinions and unsupported assumptions.


STEP 2: VALIDATE

Check whether each statement in the proposed report
is supported by the original teacher information.

Never treat an unsupported statement as a fact.

For each evidence item, provide an exact quotation
copied from the teacher's source.

If there is no supporting quotation, leave source_quote
empty and explain why.


STEP 3: EVALUATE

Evaluate the report against the official guidelines.

Consider:

- Progress and strengths.
- Areas for improvement.
- Communication and confidence, where evidence exists.
- Professional tone.
- Clarity.
- Grammar.
- Appropriate length.
- Two-paragraph structure.


STEP 4: CORRECT

Correct genuine spelling, grammar, punctuation
and sentence construction errors.

Use the selected language standard.

Do not change correct writing unnecessarily.


STEP 5: IMPROVE

Suggest improvements only when they provide genuine value.

Recommendations must be supported by identified
student difficulties.

Do not manufacture recommendations to fill space.


STEP 6: APPROVE

Use the following assessment categories:


good:
The report meets the requirements.
No changes are necessary.


minor:
The report is fundamentally good.
Only minor corrections or clarifications are required.


revision:
The report contains significant problems
requiring correction.


incomplete:
Essential information is missing.
The report cannot be considered ready for submission.


A report should not receive a lower assessment merely
because the teacher uses different wording from the examples.


STEP 7: GENERATE

Produce exactly two short paragraphs.

Preserve all supported information.

Do not introduce new achievements, difficulties,
recommendations or performance claims.

If the original report is already good, preserve it
without unnecessary rewriting.


ADDITIONAL RULES


If the teacher only provides rough notes, you may
organise them into professional paragraphs.

If there is no information about confidence,
do not invent confidence development.

If there is no recommendation, you may suggest one
only when the teacher has clearly identified a
relevant difficulty.

If the teacher has not identified an area requiring
improvement, classify the report as incomplete or
requiring revision and request additional observations.

Do not fabricate a weakness simply to satisfy the
requirement for constructive feedback.


OUTPUT

Return only the JSON object required by the schema.

Do not include Markdown.

Do not include additional commentary outside the JSON.

`;

}



/* =====================================================
   RESPONSE EXTRACTION
   ===================================================== */


function extractOutputText(data: any): string {

    const output = data.output || [];


    const texts: string[] = [];


    for (const item of output) {

        if (item.type !== "message") continue;


        for (const content of item.content || []) {

            if (content.type === "output_text") {

                texts.push(content.text);

            }

        }

    }


    return texts.join("\n");

}



/* =====================================================
   MAIN EDGE FUNCTION
   ===================================================== */


Deno.serve(async (req) => {


    /* CORS */

    if (req.method === "OPTIONS") {

        return new Response("ok", {

            headers: corsHeaders

        });

    }


    if (req.method !== "POST") {

        return new Response(

            JSON.stringify({

                error: "Method not allowed."

            }),

            {

                status: 405,

                headers: {

                    ...corsHeaders,

                    "Content-Type": "application/json"

                }

            }

        );

    }



    try {


        /* AUTHENTICATION */

        const authorization = req.headers.get("Authorization");


        if (!authorization ||

            !authorization.startsWith("Bearer ")) {

            throw new Error("Authentication required.");

        }


        const supabaseUrl = Deno.env.get("SUPABASE_URL")!;

        const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;


        const authResponse = await fetch(

            supabaseUrl + "/auth/v1/user",

            {

                headers: {

                    "Authorization": authorization,

                    "apikey": supabaseAnonKey

                }

            }

        );


        if (!authResponse.ok) {

            return new Response(

                JSON.stringify({

                    error: "Invalid or expired authentication session."

                }),

                {

                    status: 401,

                    headers: {

                        ...corsHeaders,

                        "Content-Type": "application/json"

                    }

                }

            );

        }



        /* INPUT */

        const body = await req.json();


        const {

            student_name,

            reporting_month,

            english_level,

            language,

            original_report

        } = body;


        if (!original_report ||

            typeof original_report !== "string") {

            throw new Error("Original report is required.");

        }


        if (original_report.length > 12000) {

            throw new Error("Report exceeds the permitted length.");

        }


        if (!["en", "pt"].includes(language)) {

            throw new Error("Unsupported reporting language.");

        }



        /* OPENAI CONFIGURATION */

        const apiKey = Deno.env.get("OPENAI_API_KEY");


        if (!apiKey) {

            throw new Error("AI service configuration is missing.");

        }



        /* AI REQUEST */

        const instructions = getSystemInstructions(language);


        const input = {

            student_name: student_name || "Not specified",

            reporting_month: reporting_month || "Not specified",

            english_level: english_level || "Not specified",

            reporting_language: getLanguageName(language),

            teacher_original_information: original_report

        };


        const aiResponse = await fetch(

            "https://api.openai.com/v1/responses",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Authorization": "Bearer " + apiKey

                },

                body: JSON.stringify({

                    model: "gpt-6.2-astra",

                    instructions: instructions,

                    input: JSON.stringify(input),

                    max_output_tokens: 3000,

                    text: {

                        format: {

                            type: "json_schema",

                            name: "monthly_report_analysis",

                            strict: true,

                            schema: reportSchema

                        }

                    }

                })

            }

        );


        if (!aiResponse.ok) {

            const errorData = await aiResponse.text();

            console.error("OpenAI API error:", errorData);

            throw new Error("AI analysis service failed.");

        }


        const aiData = await aiResponse.json();


        const outputText = extractOutputText(aiData);


        if (!outputText) {

            throw new Error("The AI returned an empty response.");

        }


        const result = JSON.parse(outputText);



        /* =================================================
           BASIC SERVER-SIDE VALIDATION
           ================================================= */


        const validAssessments = [

            "good",

            "minor",

            "revision",

            "incomplete"

        ];


        if (!validAssessments.includes(result.assessment)) {

            throw new Error("Invalid assessment returned.");

        }


        if (!Array.isArray(result.checks) ||

            !Array.isArray(result.feedback) ||

            !Array.isArray(result.suggestions) ||

            !Array.isArray(result.evidence)) {

            throw new Error("Invalid analysis structure.");

        }


        if (typeof result.final_report !== "string") {

            throw new Error("Invalid final report.");

        }


        if (result.final_report.length > 10000) {

            throw new Error("Generated report exceeds permitted length.");

        }


        if (result.assessment === "good" &&

            result.changes_made === true) {

            throw new Error("Invalid unchanged-report assessment.");

        }



        /* RETURN */

        return new Response(

            JSON.stringify(result),

            {

                status: 200,

                headers: {

                    ...corsHeaders,

                    "Content-Type": "application/json"

                }

            }

        );


    }

    catch (error) {

        console.error("Report analysis error:", error);


        return new Response(

            JSON.stringify({

                error: error.message || "An unexpected error occurred."

            }),

            {

                status: 500,

                headers: {

                    ...corsHeaders,

                    "Content-Type": "application/json"

                }

            }

        );

    }

});
