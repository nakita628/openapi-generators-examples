import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSchemaVersionsDiffInputSchema,
  GetSchemaVersionsDiffResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaVersionsDiffRouter = t.router({
  postXAmzTargetAWSGlueGetSchemaVersionsDiff: t.procedure
    .input(Schema.toStandardSchemaV1(GetSchemaVersionsDiffInputSchema))
    .output(Schema.toStandardSchemaV1(GetSchemaVersionsDiffResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
