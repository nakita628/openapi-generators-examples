import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteListRequestSchema, DeleteListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteList: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteListRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
