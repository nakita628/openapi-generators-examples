import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  get: oc
    .route({ method: 'GET', path: '/', deprecated: true })
    .input(type({ 'test?': type('string') })),
}
