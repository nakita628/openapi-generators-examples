import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateContactFromAddressBookRequestSchema,
  DisassociateContactFromAddressBookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateContactFromAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateContactFromAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateContactFromAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
