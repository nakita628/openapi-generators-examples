import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postHooks: oc.route({
    method: 'POST',
    path: '/hooks',
    successStatus: 201,
    successDescription: 'Successfully subscribed',
  }),
  deleteHooksId: oc
    .route({
      method: 'DELETE',
      path: '/hooks/{id}',
      successDescription: 'Successfully cancelled callback',
    })
    .input(type({ id: type('string') })),
}
