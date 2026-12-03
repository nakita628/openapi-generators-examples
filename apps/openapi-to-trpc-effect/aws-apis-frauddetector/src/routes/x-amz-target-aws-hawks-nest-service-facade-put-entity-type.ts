import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutEntityTypeRequestSchema, PutEntityTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadePutEntityTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadePutEntityType: t.procedure
    .input(Schema.toStandardSchemaV1(PutEntityTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(PutEntityTypeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
