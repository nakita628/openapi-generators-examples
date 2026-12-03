import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateContactWithAddressBookRequestSchema,
  AssociateContactWithAddressBookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateContactWithAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateContactWithAddressBook: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateContactWithAddressBookRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateContactWithAddressBookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
