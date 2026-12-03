import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteStackRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteStack: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteStackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
