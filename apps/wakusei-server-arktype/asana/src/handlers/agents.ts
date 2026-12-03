import { os } from '@orpc/server'
import { type } from 'arktype'
import { AgentResponseSchema } from '../components'

export const getAgentsAgentGid = os
  .route({
    method: 'GET',
    path: '/agents/{agent_gid}',
    tags: ['Agents'],
    summary: 'Get an agent',
    description: 'Returns the complete record for a single agent (AI Teammate).',
    successDescription: 'Successfully retrieved the requested agent.',
  })
  .input(
    type({
      agent_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'behavior_guidance' | 'description' | 'name' | 'photo' | 'photo.image_1024x1024' | 'photo.image_128x128' | 'photo.image_21x21' | 'photo.image_27x27' | 'photo.image_36x36' | 'photo.image_60x60' | 'resource_subtype' | 'workspace'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': AgentResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
