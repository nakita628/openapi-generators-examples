import { initTRPC, TRPCError } from '@trpc/server'
import { AssignTerminalsRequestSchema, AssignTerminalsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignTerminalsRouter = t.router({
  postAssignTerminals: t.procedure
    .input(AssignTerminalsRequestSchema)
    .output(AssignTerminalsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
