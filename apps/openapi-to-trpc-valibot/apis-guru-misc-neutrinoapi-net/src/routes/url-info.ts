import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { URLInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const urlInfoRouter = t.router({
  getUrlInfo: t.procedure
    .input(
      v.object({
        url: v.string(),
        'fetch-content': v.optional(v.boolean(), false),
        'ignore-certificate-errors': v.optional(v.boolean(), false),
        timeout: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          60,
        ),
        retry: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
      }),
    )
    .output(URLInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
