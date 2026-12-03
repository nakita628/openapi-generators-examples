import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAppRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeleteAppRouter = t.router({
  postXAmzTargetOpsWorks20130218DeleteApp: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAppRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
