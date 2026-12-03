import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StartInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218StartInstance: t.procedure
    .input(Schema.toStandardSchemaV1(StartInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
