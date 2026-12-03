import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GrantAccessRequestSchema, GrantAccessResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218GrantAccessRouter = t.router({
  postXAmzTargetOpsWorks20130218GrantAccess: t.procedure
    .input(Schema.toStandardSchemaV1(GrantAccessRequestSchema))
    .output(Schema.toStandardSchemaV1(GrantAccessResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
