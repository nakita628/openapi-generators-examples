import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateContactRequestSchema, UpdateContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsUpdateContactRouter = t.router({
  postXAmzTargetSSMContactsUpdateContact: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContactRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
