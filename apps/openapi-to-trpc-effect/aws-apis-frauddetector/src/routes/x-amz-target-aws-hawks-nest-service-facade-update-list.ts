import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateListRequestSchema, UpdateListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateList: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateListRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
