import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAddress: oc
    .route({ method: 'GET', path: '/{address}' })
    .input(v.object({ address: v.string() }))
    .output(v.partial(v.object({ description: v.string(), trap: v.boolean() }))),
}
