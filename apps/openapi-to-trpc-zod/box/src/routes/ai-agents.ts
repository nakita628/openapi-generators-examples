import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        mode: z.array(z.string()).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        agent_state: z.array(z.string()).exactOptional(),
        include_box_default: z.boolean().default(false).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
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
    .input(z.object({ agent_id: z.string(), fields: z.array(z.string()).exactOptional() }))
    .output(AiSingleAgentResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        type: z
          .literal('ai_agent')
          .meta({
            description: 'The type of agent used to handle queries.',
            examples: ['ai_agent'],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the AI Agent.', examples: ['My AI Agent'] }),
        access_state: z
          .string()
          .meta({
            description:
              'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
            examples: ['enabled'],
          }),
        icon_reference: z
          .string()
          .min(1)
          .meta({
            description:
              'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
            examples: ['https://cdn01.boxcdn.net/app-assets/aistudio/avatars/logo_analytics.svg'],
          })
          .exactOptional(),
        allowed_entities: z
          .array(AiAgentAllowedEntitySchema)
          .meta({ description: 'List of allowed users or groups.' })
          .exactOptional(),
        ask: AiStudioAgentAskSchema.exactOptional(),
        text_gen: AiStudioAgentTextGenSchema.exactOptional(),
        extract: AiStudioAgentExtractSchema.exactOptional(),
      }),
    )
    .output(AiSingleAgentResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiAgentsAgentId: t.procedure.input(z.object({ agent_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
