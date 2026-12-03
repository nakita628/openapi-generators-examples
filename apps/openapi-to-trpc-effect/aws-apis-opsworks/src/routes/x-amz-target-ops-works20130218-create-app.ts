import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAppRequestSchema, CreateAppResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218CreateAppRouter = t.router({
  postXAmzTargetOpsWorks20130218CreateApp: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAppRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAppResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
