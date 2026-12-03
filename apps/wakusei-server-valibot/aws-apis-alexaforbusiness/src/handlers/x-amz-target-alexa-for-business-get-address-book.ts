import { os } from '@orpc/server'
import { GetAddressBookRequestSchema, GetAddressBookResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetAddressBook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
    description: 'Gets address the book details by the address book ARN.',
    successDescription: 'Success',
  })
  .input(GetAddressBookRequestSchema)
  .output(GetAddressBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
