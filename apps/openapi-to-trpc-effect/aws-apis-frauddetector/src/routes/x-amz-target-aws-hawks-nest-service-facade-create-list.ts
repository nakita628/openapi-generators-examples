import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateListRequestSchema, CreateListResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateListRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateList: t.procedure
    .input(Schema.toStandardSchemaV1(CreateListRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateListResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
