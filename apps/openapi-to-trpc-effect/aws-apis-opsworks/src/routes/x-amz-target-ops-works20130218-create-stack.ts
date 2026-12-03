import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateStackRequestSchema, CreateStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateStackRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateStack: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStackRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
