import { os } from '@orpc/server'
import { UpdateAddressBookRequestSchema, UpdateAddressBookResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
    description: 'Updates address book details by the address book ARN.',
    successDescription: 'Success',
  })
  .input(UpdateAddressBookRequestSchema)
  .output(UpdateAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
