import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptPageRequestSchema, AcceptPageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsAcceptPageRouter = t.router({
  postXAmzTargetSSMContactsAcceptPage: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptPageRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptPageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
