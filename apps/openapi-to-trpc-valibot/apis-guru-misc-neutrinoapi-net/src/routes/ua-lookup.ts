import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UALookupResponseSchema } from '../components'

const t = initTRPC.create()

export const uaLookupRouter = t.router({
  getUaLookup: t.procedure
    .input(
      v.object({
        ua: v.string(),
        'ua-version': v.optional(v.string()),
        'ua-platform': v.optional(v.string()),
        'ua-platform-version': v.optional(v.string()),
        'ua-mobile': v.optional(v.string()),
        'device-model': v.optional(v.string()),
        'device-brand': v.optional(v.string()),
      }),
    )
    .output(UALookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
