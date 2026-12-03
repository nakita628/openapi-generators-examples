import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLocationNfsRequestSchema, CreateLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationNfs: t.procedure
    .input(CreateLocationNfsRequestSchema)
    .output(CreateLocationNfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
