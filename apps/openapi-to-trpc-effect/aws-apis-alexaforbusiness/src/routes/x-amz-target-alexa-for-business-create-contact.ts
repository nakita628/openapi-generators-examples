import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContactRequestSchema, CreateContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateContactRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateContact: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
