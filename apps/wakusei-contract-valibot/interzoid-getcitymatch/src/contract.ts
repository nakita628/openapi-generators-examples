import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGetcitymatch: oc
    .route({
      method: 'GET',
      path: '/getcitymatch',
      tags: ['City Name Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for city name data',
      description: 'Gets a similarity key for matching purposes for city name data.',
      successDescription: 'Generated similarity key for city name data',
    })
    .input(v.object({ license: v.string(), city: v.string() }))
    .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() }))),
}
