import { os } from '@orpc/server'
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

export const getAiAgents = os
  .route({
    method: 'GET',
    path: '/ai_agents',
    tags: ['AI Studio'],
    summary: 'List AI agents',
    description: 'Lists AI agents based on the provided parameters.',
    successDescription: 'A successful response including the agents list.',
  })
  .input(
    z.object({
      mode: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      agent_state: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      include_box_default: z.stringbool().default(false).exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(AiMultipleAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAiAgents = os
  .route({
    method: 'POST',
    path: '/ai_agents',
    tags: ['AI Studio'],
    summary: 'Create AI agent',
    description:
      'Creates an AI agent. At least one of the following capabilities must be provided: `ask`, `text_gen`, `extract`.',
    successDescription: 'Definition of created AI agent.',
  })
  .input(CreateAiAgentSchema)
  .output(AiSingleAgentResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAiAgentsAgentId = os
  .route({
    method: 'GET',
    path: '/ai_agents/{agent_id}',
    tags: ['AI Studio'],
    summary: 'Get AI agent by agent ID',
    description: 'Gets an AI Agent using the `agent_id` parameter.',
    successDescription: 'A successful response including the agent.',
  })
  .input(
    z.object({
      agent_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(AiSingleAgentResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAiAgentsAgentId = os
  .route({
    method: 'PUT',
    path: '/ai_agents/{agent_id}',
    tags: ['AI Studio'],
    summary: 'Update AI agent',
    description: 'Updates an AI agent.',
    successDescription: 'Definition of created AI agent.',
  })
  .input(
    z.object({
      agent_id: z.string(),
      type: z
        .literal('ai_agent')
        .meta({ description: 'The type of agent used to handle queries.', examples: ['ai_agent'] }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiAgentsAgentId = os
  .route({
    method: 'DELETE',
    path: '/ai_agents/{agent_id}',
    tags: ['AI Studio'],
    summary: 'Delete AI agent',
    description: 'Deletes an AI agent using the provided parameters.',
    successStatus: 204,
    successDescription: 'A successful response with no content.',
  })
  .input(z.object({ agent_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
