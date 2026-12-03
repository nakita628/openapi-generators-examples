import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSchemaVersionsDiffInputSchema,
  GetSchemaVersionsDiffResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaVersionsDiffRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaVersionsDiff: t.procedure
    .input(GetSchemaVersionsDiffInputSchema)
    .output(GetSchemaVersionsDiffResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
