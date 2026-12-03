import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAppValidationOutputRequestSchema,
  GetAppValidationOutputResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutputRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetAppValidationOutput: t.procedure
    .input(GetAppValidationOutputRequestSchema)
    .output(GetAppValidationOutputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
