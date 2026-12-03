import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContactRequestSchema, CreateContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateContactRouter = t.router({
  postXAmzTargetSSMContactsCreateContact: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
