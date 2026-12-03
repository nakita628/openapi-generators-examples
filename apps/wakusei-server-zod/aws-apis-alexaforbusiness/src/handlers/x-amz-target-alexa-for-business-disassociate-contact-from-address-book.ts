import { os } from '@orpc/server'
import {
  DisassociateContactFromAddressBookRequestSchema,
  DisassociateContactFromAddressBookResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DisassociateContactFromAddressBook',
    description: 'Disassociates a contact from a given address book.',
    successDescription: 'Success',
  })
  .input(DisassociateContactFromAddressBookRequestSchema)
  .output(DisassociateContactFromAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
