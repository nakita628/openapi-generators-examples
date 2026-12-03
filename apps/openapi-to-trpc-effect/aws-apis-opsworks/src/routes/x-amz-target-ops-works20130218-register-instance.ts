import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterInstanceRequestSchema, RegisterInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
