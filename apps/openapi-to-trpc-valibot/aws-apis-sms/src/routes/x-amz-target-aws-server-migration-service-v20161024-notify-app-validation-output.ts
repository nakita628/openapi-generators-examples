import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyAppValidationOutputRequestSchema,
  NotifyAppValidationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutputRouter = t.router(
  {
    postXAmzTargetAWSServerMigrationServiceV20161024NotifyAppValidationOutput: t.procedure
      .input(NotifyAppValidationOutputRequestSchema)
      .output(NotifyAppValidationOutputResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
