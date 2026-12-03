import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const structuredOutputRouter = t.router({
  getStructuredOutput: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(StructuredOutputPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStructuredOutput: t.procedure
    .input(CreateStructuredOutputDTOSchema)
    .output(StructuredOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStructuredOutputId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(StructuredOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStructuredOutputId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(StructuredOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStructuredOutputId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        schemaOverride: z.string(),
        type: z
          .enum(['ai', 'regex'])
          .meta({
            description:
              "This is the type of structured output.\n\n- 'ai': Uses an LLM to extract structured data from the conversation (default).\n- 'regex': Uses a regex pattern to extract data from the transcript without an LLM.",
          })
          .exactOptional(),
        regex: z
          .string()
          .min(1)
          .max(1000)
          .meta({
            description:
              "This is the regex pattern to match against the transcript.\n\nSimulation evaluations use a canonical transcript built from recorded messages:\nUser: and AI: dialogue, AI: tool_calls: JSON name/arguments records, and\nAI: tool_call_results: JSON results. System messages are excluded. These\nfixed labels apply even when custom artifact transcript labels are configured.\nTool payloads participate in first-match and all-match extraction in event order.\nAn empty message array falls back to the supplied transcript verbatim.\nProduction-call extraction and call preview use their existing transcripts,\nso previewing the same output on a simulation's call can return a different result.\n\nOnly used when type is 'regex'. Supports both raw patterns (e.g. '\\d+') and\nregex literal format (e.g. '/\\d+/gi'). Uses RE2 syntax for safety.\n\nThe result depends on the schema type:\n- boolean: true if the pattern matches, false otherwise\n- string: the first match or first capture group\n- number/integer: the first match parsed as a number\n- array: all matches",
          })
          .exactOptional(),
        compliancePlan: ComplianceOverrideSchema.meta({
          description:
            'Compliance configuration for this output. Only enable overrides if no sensitive data will be stored.',
          examples: [{ forceStoreOnHipaaEnabled: false }],
        }).exactOptional(),
        conditions: z
          .array(
            z.xor([
              MinMessagesConditionSchema,
              MinCallDurationConditionSchema,
              EndedReasonConditionSchema,
            ]),
          )
          .nullable()
          .meta({
            description:
              'These are the conditions that gate the execution of this structured output. Every condition must pass for the structured output to run (AND semantics). When omitted or empty, no user-defined conditions gate this output. Send null to clear a previously saved gate.',
            examples: [
              [
                { type: 'minMessages', count: 4 },
                { type: 'minCallDuration', seconds: 10 },
              ],
            ],
          })
          .exactOptional(),
        model: z
          .xor([
            WorkflowOpenAIModelSchema,
            WorkflowAnthropicModelSchema,
            WorkflowAnthropicBedrockModelSchema,
            WorkflowGoogleModelSchema,
            WorkflowCustomModelSchema,
          ])
          .meta({
            description:
              "This is the model that will be used to extract the structured output.\n\nTo provide your own custom system and user prompts for structured output extraction, populate the messages array with your system and user messages. You can specify liquid templating in your system and user messages.\nFor text extraction, you must reference 'transcript', 'messages', or 'messagesWithConfidence' with the `{{}}` syntax to access the conversation history.\nIn structured outputs, `{{messages}}` includes conversation text and tool calls/results but omits caller transcription-confidence fields. Text extraction can use `{{messagesWithConfidence}}` when the output needs the original message history with transcription confidence. These variables also apply in structured-output schema descriptions. Audio-targeted (`messages-with-audio`) extraction ignores custom messages. Stored call artifacts and API messages retain their confidence data.\nBetween the system or user messages, you must reference a variation of the structured output with the `{{}}` syntax to access the structured output definition.\ni.e.:\n`{{structuredOutput}}`\n`{{structuredOutput.name}}`\n`{{structuredOutput.description}}`\n`{{structuredOutput.schema}}`\n\nIf model is not specified, GPT-4.1 will be used by default for extraction, utilizing default system and user prompts.\nIf messages or required fields are not specified, the default system and user prompts will be used.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(40)
          .meta({ description: 'This is the name of the structured output.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'This is the description of what the structured output extracts.\n\nUse this to provide context about what data will be extracted and how it will be used.',
          })
          .exactOptional(),
        assistantIds: z
          .array(z.string())
          .meta({
            description:
              "These are the assistant IDs that this structured output is linked to.\n\nWhen linked to assistants, this structured output will be available for extraction during those assistant's calls.",
          })
          .exactOptional(),
        workflowIds: z
          .array(z.string())
          .meta({
            description:
              "These are the workflow IDs that this structured output is linked to.\n\nWhen linked to workflows, this structured output will be available for extraction during those workflow's execution.",
          })
          .exactOptional(),
        schema: JsonSchemaSchema.meta({
          description:
            'This is the JSON Schema definition for the structured output.\n\nDefines the structure and validation rules for the data that will be extracted. Supports all JSON Schema features including:\n- Objects and nested properties\n- Arrays and array validation\n- String, number, boolean, and null types\n- Enums and const values\n- Validation constraints (min/max, patterns, etc.)\n- Composition with allOf, anyOf, oneOf',
        }).exactOptional(),
      }),
    )
    .output(StructuredOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStructuredOutputRun: t.procedure
    .input(StructuredOutputRunDTOSchema)
    .output(
      z.xor([
        z.intersection(
          StructuredOutputRunPreviewResponseSchema,
          z.record(z.string(), StructuredOutputRunResultSchema),
        ),
        StructuredOutputRerunResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
