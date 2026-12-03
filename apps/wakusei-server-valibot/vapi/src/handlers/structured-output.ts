import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ComplianceOverrideSchema,
  CreateStructuredOutputDTOSchema,
  EndedReasonConditionSchema,
  JsonSchemaSchema,
  MinCallDurationConditionSchema,
  MinMessagesConditionSchema,
  StructuredOutputPaginatedResponseSchema,
  StructuredOutputRerunResponseSchema,
  StructuredOutputRunDTOSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRunResultSchema,
  StructuredOutputSchema,
  WorkflowAnthropicBedrockModelSchema,
  WorkflowAnthropicModelSchema,
  WorkflowCustomModelSchema,
  WorkflowGoogleModelSchema,
  WorkflowOpenAIModelSchema,
} from '../components'

export const getStructuredOutput = os
  .route({
    method: 'GET',
    path: '/structured-output',
    tags: ['Structured Outputs'],
    summary: 'List Structured Outputs',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
      sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      createdAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(StructuredOutputPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStructuredOutput = os
  .route({
    method: 'POST',
    path: '/structured-output',
    tags: ['Structured Outputs'],
    summary: 'Create Structured Output',
    successStatus: 201,
  })
  .input(CreateStructuredOutputDTOSchema)
  .output(StructuredOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStructuredOutputId = os
  .route({
    method: 'GET',
    path: '/structured-output/{id}',
    tags: ['Structured Outputs'],
    summary: 'Get Structured Output',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StructuredOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStructuredOutputId = os
  .route({
    method: 'DELETE',
    path: '/structured-output/{id}',
    tags: ['Structured Outputs'],
    summary: 'Delete Structured Output',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StructuredOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStructuredOutputId = os
  .route({
    method: 'PATCH',
    path: '/structured-output/{id}',
    tags: ['Structured Outputs'],
    summary: 'Update Structured Output',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      schemaOverride: v.string(),
      type: v.optional(
        v.pipe(
          v.picklist(['ai', 'regex']),
          v.description(
            "This is the type of structured output.\n\n- 'ai': Uses an LLM to extract structured data from the conversation (default).\n- 'regex': Uses a regex pattern to extract data from the transcript without an LLM.",
          ),
        ),
      ),
      regex: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description(
            "This is the regex pattern to match against the transcript.\n\nSimulation evaluations use a canonical transcript built from recorded messages:\nUser: and AI: dialogue, AI: tool_calls: JSON name/arguments records, and\nAI: tool_call_results: JSON results. System messages are excluded. These\nfixed labels apply even when custom artifact transcript labels are configured.\nTool payloads participate in first-match and all-match extraction in event order.\nAn empty message array falls back to the supplied transcript verbatim.\nProduction-call extraction and call preview use their existing transcripts,\nso previewing the same output on a simulation's call can return a different result.\n\nOnly used when type is 'regex'. Supports both raw patterns (e.g. '\\d+') and\nregex literal format (e.g. '/\\d+/gi'). Uses RE2 syntax for safety.\n\nThe result depends on the schema type:\n- boolean: true if the pattern matches, false otherwise\n- string: the first match or first capture group\n- number/integer: the first match parsed as a number\n- array: all matches",
          ),
        ),
      ),
      compliancePlan: v.optional(
        v.pipe(
          ComplianceOverrideSchema,
          v.description(
            'Compliance configuration for this output. Only enable overrides if no sensitive data will be stored.',
          ),
          v.metadata({ examples: [{ forceStoreOnHipaaEnabled: false }] }),
        ),
      ),
      conditions: v.optional(
        v.pipe(
          v.nullable(
            v.array(
              v.union([
                MinMessagesConditionSchema,
                MinCallDurationConditionSchema,
                EndedReasonConditionSchema,
              ]),
            ),
          ),
          v.description(
            'These are the conditions that gate the execution of this structured output. Every condition must pass for the structured output to run (AND semantics). When omitted or empty, no user-defined conditions gate this output. Send null to clear a previously saved gate.',
          ),
          v.metadata({
            examples: [
              [
                { type: 'minMessages', count: 4 },
                { type: 'minCallDuration', seconds: 10 },
              ],
            ],
          }),
        ),
      ),
      model: v.optional(
        v.pipe(
          v.union([
            WorkflowOpenAIModelSchema,
            WorkflowAnthropicModelSchema,
            WorkflowAnthropicBedrockModelSchema,
            WorkflowGoogleModelSchema,
            WorkflowCustomModelSchema,
          ]),
          v.description(
            "This is the model that will be used to extract the structured output.\n\nTo provide your own custom system and user prompts for structured output extraction, populate the messages array with your system and user messages. You can specify liquid templating in your system and user messages.\nFor text extraction, you must reference 'transcript', 'messages', or 'messagesWithConfidence' with the `{{}}` syntax to access the conversation history.\nIn structured outputs, `{{messages}}` includes conversation text and tool calls/results but omits caller transcription-confidence fields. Text extraction can use `{{messagesWithConfidence}}` when the output needs the original message history with transcription confidence. These variables also apply in structured-output schema descriptions. Audio-targeted (`messages-with-audio`) extraction ignores custom messages. Stored call artifacts and API messages retain their confidence data.\nBetween the system or user messages, you must reference a variation of the structured output with the `{{}}` syntax to access the structured output definition.\ni.e.:\n`{{structuredOutput}}`\n`{{structuredOutput.name}}`\n`{{structuredOutput.description}}`\n`{{structuredOutput.schema}}`\n\nIf model is not specified, GPT-4.1 will be used by default for extraction, utilizing default system and user prompts.\nIf messages or required fields are not specified, the default system and user prompts will be used.",
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description('This is the name of the structured output.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This is the description of what the structured output extracts.\n\nUse this to provide context about what data will be extracted and how it will be used.',
          ),
        ),
      ),
      assistantIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "These are the assistant IDs that this structured output is linked to.\n\nWhen linked to assistants, this structured output will be available for extraction during those assistant's calls.",
          ),
        ),
      ),
      workflowIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "These are the workflow IDs that this structured output is linked to.\n\nWhen linked to workflows, this structured output will be available for extraction during those workflow's execution.",
          ),
        ),
      ),
      schema: v.optional(
        v.pipe(
          JsonSchemaSchema,
          v.description(
            'This is the JSON Schema definition for the structured output.\n\nDefines the structure and validation rules for the data that will be extracted. Supports all JSON Schema features including:\n- Objects and nested properties\n- Arrays and array validation\n- String, number, boolean, and null types\n- Enums and const values\n- Validation constraints (min/max, patterns, etc.)\n- Composition with allOf, anyOf, oneOf',
          ),
        ),
      ),
    }),
  )
  .output(StructuredOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStructuredOutputRun = os
  .route({
    method: 'POST',
    path: '/structured-output/run',
    tags: ['Structured Outputs'],
    summary: 'Run Structured Output',
  })
  .input(StructuredOutputRunDTOSchema)
  .output(
    v.union([
      v.intersect([
        StructuredOutputRunPreviewResponseSchema,
        v.record(v.string(), StructuredOutputRunResultSchema),
      ]),
      StructuredOutputRerunResponseSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
