import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAddressBookRequestSchema, UpdateAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
