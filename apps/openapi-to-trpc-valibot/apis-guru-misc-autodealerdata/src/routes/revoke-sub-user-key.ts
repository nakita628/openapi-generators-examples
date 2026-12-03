import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const revokeSubUserKeyRouter = t.router({
  putRevokeSubUserKey: t.procedure
    .input(v.object({ apiID: v.string(), apiKey: v.string(), subUserKeyUUID: v.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
