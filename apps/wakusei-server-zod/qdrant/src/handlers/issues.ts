import { os } from '@orpc/server'
import * as z from 'zod'
import { UsageSchema } from '../components'

export const getIssues = os
  .route({
    method: 'GET',
    path: '/issues',
    tags: ['Beta'],
    summary: 'Get issues',
    description: 'Get a report of performance issues and configuration suggestions',
    successDescription: 'Successful response',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIssues = os
  .route({
    method: 'DELETE',
    path: '/issues',
    tags: ['Beta'],
    summary: 'Clear issues',
    description: 'Removes all issues reported so far',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
