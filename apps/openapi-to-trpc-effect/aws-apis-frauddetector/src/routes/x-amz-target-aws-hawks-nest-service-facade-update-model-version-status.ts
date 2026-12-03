import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateModelVersionStatusRequestSchema,
  UpdateModelVersionStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateModelVersionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateModelVersionStatusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
