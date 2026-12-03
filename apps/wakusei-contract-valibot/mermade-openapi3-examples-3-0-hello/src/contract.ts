import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getHello: oc
    .route({ method: 'GET', path: '/hello' })
    .input(v.object({ name: v.string() }))
    .output(v.string()),
}
