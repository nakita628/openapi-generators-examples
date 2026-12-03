import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateContactWithAddressBookRequestSchema,
  AssociateContactWithAddressBookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessAssociateContactWithAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessAssociateContactWithAddressBook: t.procedure
    .input(AssociateContactWithAddressBookRequestSchema)
    .output(AssociateContactWithAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
