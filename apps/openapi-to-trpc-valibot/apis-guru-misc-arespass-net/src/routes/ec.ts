import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EcSchema } from '../components'

const t = initTRPC.create()

export const ecRouter = t.router({
  getEc: t.procedure
    .input(
      v.object({
        password: v.string(),
        outputFormat: v.optional(v.string()),
        penalty: v.optional(v.number()),
        reqId: v.optional(v.string()),
      }),
    )
    .output(EcSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
