import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AiAgentAllowedEntitySchema,
  AiMultipleAgentResponseSchema,
  AiSingleAgentResponseFullSchema,
  AiStudioAgentAskSchema,
  AiStudioAgentExtractSchema,
  AiStudioAgentTextGenSchema,
  CreateAiAgentSchema,
} from '../components'

const t = initTRPC.create()

export const aiAgentsRouter = t.router({
  getAiAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(Schema.Array(Schema.String)),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          agent_state: Schema.optionalKey(Schema.Array(Schema.String)),
          include_box_default: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AiMultipleAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiAgents: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAiAgentSchema))
    .output(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          type: Schema.Literal('ai_agent').annotate({
            description: 'The type of agent used to handle queries.',
            jsonSchemaExamples: ['ai_agent'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the AI Agent.',
            jsonSchemaExamples: ['My AI Agent'],
          }),
          access_state: Schema.String.annotate({
            description:
              'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
            jsonSchemaExamples: ['enabled'],
          }),
          icon_reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
              jsonSchemaExamples: [
                'https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg',
              ],
            }),
          ),
          allowed_entities: Schema.optionalKey(
            Schema.Array(AiAgentAllowedEntitySchema).annotate({
              description: 'List of allowed users or groups.',
            }),
          ),
          ask: Schema.optionalKey(AiStudioAgentAskSchema),
          text_gen: Schema.optionalKey(AiStudioAgentTextGenSchema),
          extract: Schema.optionalKey(AiStudioAgentExtractSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AiSingleAgentResponseFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiAgentsAgentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
