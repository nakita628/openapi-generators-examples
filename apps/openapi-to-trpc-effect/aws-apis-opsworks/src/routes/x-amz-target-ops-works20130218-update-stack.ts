import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateStackRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateStackRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateStack: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateStackRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
