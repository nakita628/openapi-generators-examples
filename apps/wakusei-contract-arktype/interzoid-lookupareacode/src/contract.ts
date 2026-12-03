import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ license: type('string'), areacode: type('string') }))
    .output(
      type({
        'Abbreviation?': 'string',
        'AreaCode?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'Locale?': 'string',
        'PrimaryCity?': 'string',
      }),
    ),
}
