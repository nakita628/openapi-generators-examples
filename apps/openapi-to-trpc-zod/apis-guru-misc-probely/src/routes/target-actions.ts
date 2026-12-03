import { initTRPC, TRPCError } from '@trpc/server'
import { ActionsSchema, TargetIdsSchema } from '../components'

const t = initTRPC.create()

export const targetActionsRouter = t.router({
  postTargetActions: t.procedure
    .input(TargetIdsSchema)
    .output(ActionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
