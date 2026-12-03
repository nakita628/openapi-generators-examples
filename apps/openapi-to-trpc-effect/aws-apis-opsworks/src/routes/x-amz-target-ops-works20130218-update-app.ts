import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAppRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateAppRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateApp: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAppRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
