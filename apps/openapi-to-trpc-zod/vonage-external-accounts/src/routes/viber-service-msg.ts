import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VSMAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const viberServiceMsgRouter = t.router({
  getViberServiceMsgExternalId: t.procedure
    .input(z.object({ external_id: z.string() }))
    .output(VSMAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
