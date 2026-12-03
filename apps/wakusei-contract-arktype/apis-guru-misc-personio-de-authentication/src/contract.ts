import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { AuthenticationTokenResponseSchema } from './components'

export const contract = {
  postAuth: oc
    .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
    .input(type({ client_id: type('string'), client_secret: type('string') }))
    .output(AuthenticationTokenResponseSchema),
}
