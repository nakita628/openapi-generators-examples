import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSupportedPhoneNumberCountriesResponseSchema } from '../components'

export const getPhoneNumberCountriesProductType = os
  .route({
    method: 'GET',
    path: '/phone-number-countries#product-type',
    description: 'Lists supported phone number countries.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'product-type': z.enum(['BusinessCalling', 'VoiceConnector', 'SipMediaApplicationDialIn']),
    }),
  )
  .output(ListSupportedPhoneNumberCountriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
