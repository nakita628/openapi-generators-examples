import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetNotifications = os
  .route({
    method: 'GET',
    path: '/get_notifications',
    summary: 'get notifications (the bell icon)',
    successDescription: 'Returns a list of notifications.',
  })
  .input(
    v.object({
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
