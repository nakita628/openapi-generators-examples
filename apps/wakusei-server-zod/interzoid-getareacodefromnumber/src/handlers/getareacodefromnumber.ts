import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetareacodefromnumber = os
  .route({
    method: 'GET',
    path: '/getareacodefromnumber',
    tags: ['Area Code Information'],
    summary: 'Gets area code information from a telephone number',
    description:
      'The area code will be parsed out of a telephone number and used to retrieve information about the area code.',
    successDescription: 'Telephone number area code information',
  })
  .input(z.object({ license: z.string(), number: z.string() }))
  .output(
    z.object({
      Abbreviation: z.string().exactOptional(),
      AreaCode: z.string().exactOptional(),
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Locale: z.string().exactOptional(),
      PrimaryCity: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
