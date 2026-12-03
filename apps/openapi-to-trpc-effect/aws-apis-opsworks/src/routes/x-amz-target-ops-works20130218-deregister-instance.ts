import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
