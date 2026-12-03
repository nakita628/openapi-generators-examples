import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      format: FormatEnumSchema.exactOptional(),
      delimiter: z.string().default(';').exactOptional(),
      timezone: z.string().default('UTC').exactOptional(),
    }),
  )
  .output(GetApiUsage200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
