import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ license: v.string(), zip: v.string() }))
    .output(
      v.partial(
        v.object({
          AreaSquareMiles: v.string(),
          City: v.string(),
          Code: v.string(),
          Credits: v.string(),
          ElderlyHouseholdPercent: v.string(),
          FarmerHouseholdPercent: v.string(),
          IncomePercent100k: v.string(),
          IncomePercent200k: v.string(),
          IncomePercent50k: v.string(),
          Latitude: v.string(),
          Longitude: v.string(),
          MarriedHouseholdPercent: v.string(),
          Population: v.string(),
          State: v.string(),
          ZipCode: v.string(),
        }),
      ),
    ),
}
