import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        mode: v.optional(v.array(v.string())),
        fields: v.optional(v.array(v.string())),
        agent_state: v.optional(v.array(v.string())),
        include_box_default: v.optional(v.boolean(), false),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(AiMultipleAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiAgents: t.procedure
    .input(CreateAiAgentSchema)
    .output(AiSingleAgentResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiAgentsAgentId: t.procedure
    .input(v.object({ agent_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(AiSingleAgentResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        type: v.pipe(
          v.literal('ai_agent'),
          v.description('The type of agent used to handle queries.'),
          v.metadata({ examples: ['ai_agent'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the AI Agent.'),
          v.metadata({ examples: ['My AI Agent'] }),
        ),
        access_state: v.pipe(
          v.string(),
          v.description(
            'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
          ),
          v.metadata({ examples: ['enabled'] }),
        ),
        icon_reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
            ),
            v.metadata({
              examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
            }),
          ),
        ),
        allowed_entities: v.optional(
          v.pipe(
            v.array(AiAgentAllowedEntitySchema),
            v.description('List of allowed users or groups.'),
          ),
        ),
        ask: v.optional(AiStudioAgentAskSchema),
        text_gen: v.optional(AiStudioAgentTextGenSchema),
        extract: v.optional(AiStudioAgentExtractSchema),
      }),
    )
    .output(AiSingleAgentResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiAgentsAgentId: t.procedure.input(v.object({ agent_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
