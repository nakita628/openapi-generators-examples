import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContactRequestSchema, GetContactResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsGetContactRouter = t.router({
  postXAmzTargetSSMContactsGetContact: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
