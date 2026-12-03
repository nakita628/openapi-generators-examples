import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckSchemaVersionValidityInputSchema,
  CheckSchemaVersionValidityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCheckSchemaVersionValidityRouter = t.router({
  postXAmzTargetAWSGlueCheckSchemaVersionValidity: t.procedure
    .input(Schema.toStandardSchemaV1(CheckSchemaVersionValidityInputSchema))
    .output(Schema.toStandardSchemaV1(CheckSchemaVersionValidityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
