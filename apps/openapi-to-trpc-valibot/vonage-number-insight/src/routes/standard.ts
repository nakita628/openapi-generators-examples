import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NiResponseJsonStandardSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandardFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
        cnam: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([NiResponseJsonStandardSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
