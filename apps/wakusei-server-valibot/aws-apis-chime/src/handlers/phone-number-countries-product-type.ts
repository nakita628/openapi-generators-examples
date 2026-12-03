import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

export const getPhoneNumberCountriesProductType = os
  .route({
    method: 'GET',
    path: '/phone-number-countries#product-type',
    description: 'Lists supported phone number countries.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'product-type': v.picklist([
        'BusinessCalling',
        'VoiceConnector',
        'SipMediaApplicationDialIn',
      ]),
    }),
  )
  .output(ListSupportedPhoneNumberCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
