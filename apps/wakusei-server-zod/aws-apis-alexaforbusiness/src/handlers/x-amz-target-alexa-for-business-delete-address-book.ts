import { os } from '@orpc/server'
import { DeleteAddressBookRequestSchema, DeleteAddressBookResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
    description: 'Deletes an address book by the address book ARN.',
    successDescription: 'Success',
  })
  .input(DeleteAddressBookRequestSchema)
  .output(DeleteAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
