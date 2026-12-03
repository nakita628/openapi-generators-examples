import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NiResponseJsonBasicSchema } from '../components'

const t = initTRPC.create()

export const basicRouter = t.router({
  getBasicFormat: t.procedure
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        number: v.pipe(v.string(), v.regex(/^[0-9-+\(\)\s]*$/)),
        country: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{2}/))),
      }),
    )
    .output(NiResponseJsonBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
