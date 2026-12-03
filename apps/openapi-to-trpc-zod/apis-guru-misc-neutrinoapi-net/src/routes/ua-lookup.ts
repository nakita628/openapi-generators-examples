import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UALookupResponseSchema } from '../components'

const t = initTRPC.create()

export const uaLookupRouter = t.router({
  getUaLookup: t.procedure
    .input(
      z.object({
        ua: z.string(),
        'ua-version': z.string().exactOptional(),
        'ua-platform': z.string().exactOptional(),
        'ua-platform-version': z.string().exactOptional(),
        'ua-mobile': z.string().exactOptional(),
        'device-model': z.string().exactOptional(),
        'device-brand': z.string().exactOptional(),
      }),
    )
    .output(UALookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
