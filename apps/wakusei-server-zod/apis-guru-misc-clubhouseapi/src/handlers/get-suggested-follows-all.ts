import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetSuggestedFollowsAll = os
  .route({
    method: 'GET',
    path: '/get_suggested_follows_all',
    summary: 'gets suggested follows during signup',
    successDescription: 'a list of users to follow. bios truncated to 80 chars.',
  })
  .input(
    z.object({
      in_onboarding: z.stringbool().exactOptional(),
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
