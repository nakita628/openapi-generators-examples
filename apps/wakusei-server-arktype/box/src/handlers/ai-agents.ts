import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'mode?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'agent_state?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'include_box_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      agent_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      agent_id: type('string'),
      type: type("'ai_agent'").describe('The type of agent used to handle queries.'),
      name: type('string').describe('The name of the AI Agent.'),
      access_state: type('string').describe(
        'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
      ),
      'icon_reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
        ),
      'allowed_entities?': type(AiAgentAllowedEntitySchema)
        .array()
        .describe('List of allowed users or groups.'),
      'ask?': AiStudioAgentAskSchema,
      'text_gen?': AiStudioAgentTextGenSchema,
      'extract?': AiStudioAgentExtractSchema,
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
  .input(type({ agent_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
