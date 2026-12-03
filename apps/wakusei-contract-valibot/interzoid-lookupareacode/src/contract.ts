import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ license: v.string(), areacode: v.string() }))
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
    ),
}
