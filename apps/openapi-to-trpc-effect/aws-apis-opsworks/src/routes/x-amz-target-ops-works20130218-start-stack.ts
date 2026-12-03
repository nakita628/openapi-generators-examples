import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218StartStackRouter = t.router({
  postXAmzTargetOpsWorks20130218StartStack: t.procedure
    .input(Schema.toStandardSchemaV1(StartStackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
