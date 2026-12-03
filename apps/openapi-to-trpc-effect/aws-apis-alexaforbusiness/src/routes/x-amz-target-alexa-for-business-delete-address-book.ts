import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAddressBookRequestSchema, DeleteAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
