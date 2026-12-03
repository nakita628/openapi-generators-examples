import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const vinDecodeRouter = t.router({
  getVinDecode: t.procedure
    .input(
      v.object({
        jwt: v.string(),
        vin: v.string(),
        passEmpty: v.optional(v.boolean(), false),
        includeRecall: v.optional(v.boolean(), true),
      }),
    )
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
