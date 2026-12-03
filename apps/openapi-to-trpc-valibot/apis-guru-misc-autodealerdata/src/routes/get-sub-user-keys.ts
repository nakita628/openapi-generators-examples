import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getSubUserKeysRouter = t.router({
  getGetSubUserKeys: t.procedure
    .input(v.object({ apiID: v.string(), apiKey: v.string() }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
