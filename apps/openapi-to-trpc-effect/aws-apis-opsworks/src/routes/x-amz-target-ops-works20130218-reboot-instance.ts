import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RebootInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RebootInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218RebootInstance: t.procedure
    .input(Schema.toStandardSchemaV1(RebootInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
