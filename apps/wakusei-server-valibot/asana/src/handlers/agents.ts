import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      agent_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'behavior_guidance',
              'description',
              'name',
              'photo',
              'photo.image_1024x1024',
              'photo.image_128x128',
              'photo.image_21x21',
              'photo.image_27x27',
              'photo.image_36x36',
              'photo.image_60x60',
              'resource_subtype',
              'workspace',
            ]),
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AgentResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
