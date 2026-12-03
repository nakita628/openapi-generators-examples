import { initTRPC, TRPCError } from '@trpc/server'
import { CheckPushRequestSchema, CheckPushResponseSchema } from '../components'

const t = initTRPC.create()

export const checkPushRouter = t.router({
  postCheckPush: t.procedure
    .input(CheckPushRequestSchema)
    .output(CheckPushResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
