import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenericStringSchema } from '../components'

export const getOperationGetShippingLabelActionGetShippingLabel = os
  .route({
    method: 'GET',
    path: '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    description:
      'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetShippingLabel'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      jobIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(GenericStringSchema).array(),
      ),
      'name?': type('string').describe(
        'Specifies the name of the person responsible for shipping this package.',
      ),
      'company?': type('string').describe(
        'Specifies the name of the company that will ship this package.',
      ),
      'phoneNumber?': type('string').describe(
        'Specifies the phone number of the person responsible for shipping this package.',
      ),
      'country?': type('string').describe(
        'Specifies the name of your country for the return address.',
      ),
      'stateOrProvince?': type('string').describe(
        'Specifies the name of your state or your province for the return address.',
      ),
      'city?': type('string').describe('Specifies the name of your city for the return address.'),
      'postalCode?': type('string').describe('Specifies the postal code for the return address.'),
      'street1?': type('string').describe(
        'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
      ),
      'street2?': type('string').describe(
        'Specifies the optional second part of the street address for the return address, for example Suite 100.',
      ),
      'street3?': type('string').describe(
        'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
      ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: type("'GetShippingLabel'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationGetShippingLabelActionGetShippingLabel = os
  .route({
    method: 'POST',
    path: '/#Operation=GetShippingLabel&Action=GetShippingLabel',
    description:
      'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'GetShippingLabel'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      Operation: type("'GetShippingLabel'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
