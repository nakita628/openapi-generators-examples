import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetzipcodeinfo: oc
    .route({
      method: 'GET',
      path: '/getzipcodeinfo',
      tags: ['Detailed Zip Code Information'],
      summary: 'Gets detailed zip code information',
      description:
        'For a given zip code, detailed information is returned, including city, state, latitude, longitude, area size, and various population demographics, including income, age, and presence of farming data.',
      successDescription: 'Zip code detailed code information',
    })
    .input(type({ license: type('string'), zip: type('string') }))
    .output(
      type({
        'AreaSquareMiles?': 'string',
        'City?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'ElderlyHouseholdPercent?': 'string',
        'FarmerHouseholdPercent?': 'string',
        'IncomePercent100k?': 'string',
        'IncomePercent200k?': 'string',
        'IncomePercent50k?': 'string',
        'Latitude?': 'string',
        'Longitude?': 'string',
        'MarriedHouseholdPercent?': 'string',
        'Population?': 'string',
        'State?': 'string',
        'ZipCode?': 'string',
      }),
    ),
}
