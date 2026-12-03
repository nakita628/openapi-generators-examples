import { initTRPC, TRPCError } from '@trpc/server'
import { ImportModelRequestSchema, ImportModelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ImportModelRouter = t.router({
  postXAmzTargetComprehend20171127ImportModel: t.procedure
    .input(ImportModelRequestSchema)
    .output(ImportModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
