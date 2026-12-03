import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ id: z.string() })),
}
