import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.object({}))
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
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
