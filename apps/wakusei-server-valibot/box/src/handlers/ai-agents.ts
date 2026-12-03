import { os } from '@orpc/server'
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
    v.object({
      mode: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      agent_state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_box_default: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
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
    v.object({
      agent_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ agent_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
