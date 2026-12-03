import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContactRequestSchema, DeleteContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsDeleteContactRouter = t.router({
  postXAmzTargetSSMContactsDeleteContact: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContactRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
