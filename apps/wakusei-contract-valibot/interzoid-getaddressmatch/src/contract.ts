import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGetaddressmatch: oc
    .route({
      method: 'GET',
      path: '/getaddressmatch',
      tags: ['Street Address Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for address data',
      description: 'Gets a similarity key for matching purposes for street address data\n',
      successDescription: 'Generated similarity key for address data',
    })
    .input(v.object({ license: v.string(), address: v.string() }))
    .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() }))),
}
