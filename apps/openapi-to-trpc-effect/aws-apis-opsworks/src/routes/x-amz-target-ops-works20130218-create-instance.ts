import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateInstanceRequestSchema, CreateInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateInstance: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
