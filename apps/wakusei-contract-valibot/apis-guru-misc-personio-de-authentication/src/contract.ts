import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { AuthenticationTokenResponseSchema } from './components'

export const contract = {
  postAuth: oc
    .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
    .input(v.object({ client_id: v.string(), client_secret: v.string() }))
    .output(AuthenticationTokenResponseSchema),
}
