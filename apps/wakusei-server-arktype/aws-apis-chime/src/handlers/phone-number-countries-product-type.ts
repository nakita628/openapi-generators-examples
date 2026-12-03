import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

export const getPhoneNumberCountriesProductType = os
  .route({
    method: 'GET',
    path: '/phone-number-countries#product-type',
    description: 'Lists supported phone number countries.',
    successDescription: 'Success',
  })
  .input(
    type({
      'product-type': type("'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'"),
    }),
  )
  .output(ListSupportedPhoneNumberCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
