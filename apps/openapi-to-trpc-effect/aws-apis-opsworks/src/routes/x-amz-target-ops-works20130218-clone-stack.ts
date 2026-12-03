import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloneStackRequestSchema, CloneStackResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CloneStackRouter = t.router({
  postXAmzTargetOpsWorks20130218CloneStack: t.procedure
    .input(Schema.toStandardSchemaV1(CloneStackRequestSchema))
    .output(Schema.toStandardSchemaV1(CloneStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
