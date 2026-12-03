import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterSchemaVersionInputSchema,
  RegisterSchemaVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRegisterSchemaVersionRouter = t.router({
  postXAmzTargetAWSGlueRegisterSchemaVersion: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterSchemaVersionInputSchema))
    .output(Schema.toStandardSchemaV1(RegisterSchemaVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
