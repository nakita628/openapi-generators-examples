import { oc } from '@orpc/contract'
import * as z from 'zod'
import { AuthenticationTokenResponseSchema } from './components'

export const contract = {
  postAuth: oc
    .route({ method: 'POST', path: '/auth', description: 'Request Authentication Token' })
    .input(z.object({ client_id: z.string(), client_secret: z.string() }))
    .output(AuthenticationTokenResponseSchema),
}
