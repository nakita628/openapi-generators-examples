import { os } from '@orpc/server'
import { CreateAddressRequestSchema, CreateAddressResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateAddress = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    description:
      'Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown.',
    successDescription: 'Success',
  })
  .input(CreateAddressRequestSchema)
  .output(CreateAddressResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
