import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckContactRequestBodySchema, CheckContactResponseSchema } from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  postContacts: t.procedure
    .input(Schema.toStandardSchemaV1(CheckContactRequestBodySchema))
    .output(Schema.toStandardSchemaV1(CheckContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
