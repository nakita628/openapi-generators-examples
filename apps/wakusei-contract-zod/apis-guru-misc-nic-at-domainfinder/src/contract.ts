import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiV1Suggest: oc
    .route({
      method: 'GET',
      path: '/api/v1/suggest',
      summary: 'Get .at domain name suggestions',
      description:
        'Provides a list of available .at domain names related to the given input term or domain',
      successDescription: 'List of domain suggestions',
    })
    .input(z.object({ term: z.string() }))
    .output(
      z
        .object({ '': z.array(z.string()).exactOptional() })
        .meta({ examples: [['mynewdomain.at', 'newdomain.at']] }),
    ),
}
