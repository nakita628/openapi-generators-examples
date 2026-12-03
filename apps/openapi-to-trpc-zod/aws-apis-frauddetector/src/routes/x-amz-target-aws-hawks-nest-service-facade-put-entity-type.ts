import { initTRPC, TRPCError } from '@trpc/server'
import { PutEntityTypeRequestSchema, PutEntityTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutEntityTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutEntityType: t.procedure
    .input(PutEntityTypeRequestSchema)
    .output(PutEntityTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
