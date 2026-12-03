import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetApiUsage200ResponseSchema } from '../components'

export const getApiUsage = os
  .route({
    method: 'GET',
    path: '/api_usage',
    tags: ['advanced'],
    summary: 'API usage',
    description:
      "The API Usage endpoint returns your API credit usage for the current minute (`current_usage`) and your plan's per-minute limit (`plan_limit`). API credits are counted per minute on every plan. Only the Basic plan has a daily cap of 800 API credits, which resets at midnight UTC. Paid plans have no daily limit, so `daily_usage` and `plan_daily_limit` are returned only on the Basic plan. Use this endpoint to check how close you are to your limit before sending more requests.",
  })
  .input(
    v.object({
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.optional(v.string(), ';')),
      timezone: v.optional(v.optional(v.string(), 'UTC')),
    }),
  )
  .output(GetApiUsage200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
