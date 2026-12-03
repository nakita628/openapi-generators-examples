import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAppValidationOutputRequestSchema,
  GetAppValidationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput: t.procedure
    .input(Schema.toStandardSchemaV1(GetAppValidationOutputRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAppValidationOutputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
