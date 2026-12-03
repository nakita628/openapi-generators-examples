import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEntityTypeRequestSchema, DeleteEntityTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEntityTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEntityTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
