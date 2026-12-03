import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAddressBookRequestSchema, GetAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessGetAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(GetAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
