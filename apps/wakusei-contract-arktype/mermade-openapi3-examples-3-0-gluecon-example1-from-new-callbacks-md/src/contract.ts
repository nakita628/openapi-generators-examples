import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postSubscribe: oc
    .route({
      method: 'POST',
      path: '/subscribe',
      successStatus: 201,
      successDescription: 'Created subscription to webhook',
    })
    .input(type({ 'url?': 'string.url' })),
}
