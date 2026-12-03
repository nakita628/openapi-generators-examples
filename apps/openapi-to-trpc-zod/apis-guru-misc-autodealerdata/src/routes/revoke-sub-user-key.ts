import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const revokeSubUserKeyRouter = t.router({
  putRevokeSubUserKey: t.procedure
    .input(z.object({ apiID: z.string(), apiKey: z.string(), subUserKeyUUID: z.string() }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
