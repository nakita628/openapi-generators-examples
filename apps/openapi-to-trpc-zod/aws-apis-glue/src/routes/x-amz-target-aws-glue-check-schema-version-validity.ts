import { initTRPC, TRPCError } from '@trpc/server'
import {
  CheckSchemaVersionValidityInputSchema,
  CheckSchemaVersionValidityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCheckSchemaVersionValidityRouter = t.router({
  postXAmzTargetAWSGlueCheckSchemaVersionValidity: t.procedure
    .input(CheckSchemaVersionValidityInputSchema)
    .output(CheckSchemaVersionValidityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
