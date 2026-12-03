import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetareacode: oc
    .route({
      method: 'GET',
      path: '/getareacode',
      tags: ['Area Code Information'],
      summary: 'Gets telephone area code information',
      description: 'Gets telephone area code information for a given area code.',
      successDescription: 'Telephone area code information',
    })
    .input(z.object({ license: z.string(), areacode: z.string() }))
    .output(
      z.object({
        Abbreviation: z.string().exactOptional(),
        AreaCode: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Locale: z.string().exactOptional(),
        PrimaryCity: z.string().exactOptional(),
      }),
    ),
}
