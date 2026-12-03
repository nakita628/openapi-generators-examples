import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyAppValidationOutputRequestSchema,
  NotifyAppValidationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput: t.procedure
      .input(Schema.toStandardSchemaV1(NotifyAppValidationOutputRequestSchema))
      .output(Schema.toStandardSchemaV1(NotifyAppValidationOutputResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
