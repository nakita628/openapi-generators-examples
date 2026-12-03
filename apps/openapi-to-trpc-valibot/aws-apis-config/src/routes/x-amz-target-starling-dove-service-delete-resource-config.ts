import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourceConfigRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteResourceConfig: t.procedure
    .input(DeleteResourceConfigRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
