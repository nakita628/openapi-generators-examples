import { os } from '@orpc/server'
import {
  AssociateContactWithAddressBookRequestSchema,
  AssociateContactWithAddressBookResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateContactWithAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateContactWithAddressBook',
    description: 'Associates a contact with a given address book.',
    successDescription: 'Success',
  })
  .input(AssociateContactWithAddressBookRequestSchema)
  .output(AssociateContactWithAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
