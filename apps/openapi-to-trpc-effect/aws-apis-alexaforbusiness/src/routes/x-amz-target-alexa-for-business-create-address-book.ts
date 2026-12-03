import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAddressBookRequestSchema, CreateAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
