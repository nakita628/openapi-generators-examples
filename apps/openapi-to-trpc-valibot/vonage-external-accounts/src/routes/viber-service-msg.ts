import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VSMAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const viberServiceMsgRouter = t.router({
  getViberServiceMsgExternalId: t.procedure
    .input(v.object({ external_id: v.string() }))
    .output(VSMAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
