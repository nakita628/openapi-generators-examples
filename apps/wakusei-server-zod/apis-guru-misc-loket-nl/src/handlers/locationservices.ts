import { os } from '@orpc/server'
import * as z from 'zod'

export const getLocationservicesAddress = os
  .route({
    method: 'GET',
    path: '/locationservices/address',
    tags: ['Address'],
    summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
    description:
      '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
  })
  .input(
    z.object({
      postalCode: z.string(),
      houseNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
