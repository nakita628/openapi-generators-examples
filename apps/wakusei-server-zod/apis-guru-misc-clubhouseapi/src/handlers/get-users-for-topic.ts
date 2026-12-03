import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetUsersForTopic = os
  .route({
    method: 'GET',
    path: '/get_users_for_topic',
    summary: 'looks up users by topic.',
    successDescription: 'returns list of users with pagination. Bios truncated to 80 chars.',
  })
  .input(
    z.object({
      topic_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
