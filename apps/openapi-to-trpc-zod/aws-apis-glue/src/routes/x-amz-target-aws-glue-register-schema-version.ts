import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterSchemaVersionInputSchema,
  RegisterSchemaVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRegisterSchemaVersionRouter = t.router({
  postXAmzTargetAWSGlueRegisterSchemaVersion: t.procedure
    .input(RegisterSchemaVersionInputSchema)
    .output(RegisterSchemaVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
