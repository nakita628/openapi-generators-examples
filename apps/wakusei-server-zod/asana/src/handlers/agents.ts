import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      agent_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: AgentResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
