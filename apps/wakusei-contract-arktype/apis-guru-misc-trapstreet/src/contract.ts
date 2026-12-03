import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getAddress: oc
    .route({ method: 'GET', path: '/{address}' })
    .input(type({ address: type('string') }))
    .output(type({ 'description?': 'string', 'trap?': 'boolean' })),
}
