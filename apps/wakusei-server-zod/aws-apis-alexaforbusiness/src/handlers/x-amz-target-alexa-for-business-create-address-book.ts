import { os } from '@orpc/server'
import { CreateAddressBookRequestSchema, CreateAddressBookResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
    description: 'Creates an address book with the specified details.',
    successDescription: 'Success',
  })
  .input(CreateAddressBookRequestSchema)
  .output(CreateAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
