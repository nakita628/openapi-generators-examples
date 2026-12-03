import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getHello: oc
    .route({ method: 'GET', path: '/hello' })
    .input(type({ name: type('string') }))
    .output(type('string')),
}
