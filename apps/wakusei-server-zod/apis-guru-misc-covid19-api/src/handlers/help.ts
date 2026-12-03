import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
  .output(
    z.array(
      z.object({
        'alpha-2-code': z.string().exactOptional(),
        'alpha-3-code': z.string().exactOptional(),
        latitude: z.float32().exactOptional(),
        longitude: z.float32().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
