import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHelpCountries = os
  .route({
    method: 'GET',
    path: '/help/countries',
    tags: ['Help'],
    summary: 'getListOfCountries',
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    successDescription:
      'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
  })
  .input(v.object({ format: v.optional(v.optional(v.picklist(['json', 'xml']), 'json')) }))
  .output(
    v.array(
      v.partial(
        v.object({
          'alpha-2-code': v.string(),
          'alpha-3-code': v.string(),
          latitude: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          longitude: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          name: v.string(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
