import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssignInstanceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218AssignInstanceRouter = t.router({
  postXAmzTargetOpsWorks20130218AssignInstance: t.procedure
    .input(Schema.toStandardSchemaV1(AssignInstanceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
