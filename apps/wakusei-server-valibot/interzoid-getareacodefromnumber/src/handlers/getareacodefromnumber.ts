import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ license: v.string(), number: v.string() }))
  .output(
    v.partial(
      v.object({
        Abbreviation: v.string(),
        AreaCode: v.string(),
        Code: v.string(),
        Credits: v.string(),
        Locale: v.string(),
        PrimaryCity: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
