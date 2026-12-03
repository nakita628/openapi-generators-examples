import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ term: v.string() }))
    .output(
      v.pipe(
        v.partial(v.object({ '': v.array(v.string()) })),
        v.metadata({ examples: [['mynewdomain.at', 'newdomain.at']] }),
      ),
    ),
}
