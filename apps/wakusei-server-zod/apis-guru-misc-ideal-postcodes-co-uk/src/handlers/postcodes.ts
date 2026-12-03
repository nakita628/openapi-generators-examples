import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyParamSchema,
  FilterParamSchema,
  PafPostcodeSchema,
  PageParamSchema,
  PostcodeResponseSchema,
} from '../components'

export const getPostcodesPostcode = os
  .route({
    method: 'GET',
    path: '/postcodes/{postcode}',
    tags: ['UK'],
    summary: 'Lookup Postcode',
    description:
      'Returns the complete list of addresses for a postcode. Postcode searches are space and case insensitive.\n\nThe Postcode Lookup API provides a JSON interface to search UK addresses from a postcode. It can be used to power Postcode Lookup driven address searches, like [Postcode Lookup](/postcode-lookup).\n\n## Postcode Not Found\n\nLookup balance is unaffected by invalid postcodes. The API returns a `404` response with response body:\n\n```json\n{\n  "code": 4040,\n  "message": "Postcode not found",\n  "suggestions": ["SW1A 0AA"]\n}\n```\n\n### Suggestions\n\nIf a postcode cannot be found, the API will provide up to 5 closest matching postcodes. Common errors will be corrected first (e.g. mixing up `O` and `0` or `I` and `1`).\n\nIf the suggestion list is small (fewer than 3), there is a high probability the correct postcode is there. You may notify the user or immediately trigger new searches.\n\nThe suggestion list will be empty if the postcode has deviated too far from a valid postcode format.\n\n## Multiple Residence\n\nA small number of postcodes will return more than 100 premises. These may require pagination. Use `page` to paginate the result set.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      postcode: PafPostcodeSchema,
      api_key: ApiKeyParamSchema.exactOptional(),
      filter: FilterParamSchema.exactOptional(),
      page: PageParamSchema.exactOptional(),
    }),
  )
  .output(PostcodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
