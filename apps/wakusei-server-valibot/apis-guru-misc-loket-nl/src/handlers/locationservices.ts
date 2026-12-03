import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      postalCode: v.string(),
      houseNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
