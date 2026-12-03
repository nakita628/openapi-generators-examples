import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ license: z.string(), zip: z.string() }))
    .output(
      z.object({
        AreaSquareMiles: z.string().exactOptional(),
        City: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        ElderlyHouseholdPercent: z.string().exactOptional(),
        FarmerHouseholdPercent: z.string().exactOptional(),
        IncomePercent100k: z.string().exactOptional(),
        IncomePercent200k: z.string().exactOptional(),
        IncomePercent50k: z.string().exactOptional(),
        Latitude: z.string().exactOptional(),
        Longitude: z.string().exactOptional(),
        MarriedHouseholdPercent: z.string().exactOptional(),
        Population: z.string().exactOptional(),
        State: z.string().exactOptional(),
        ZipCode: z.string().exactOptional(),
      }),
    ),
}
