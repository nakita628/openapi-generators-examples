import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postSubscribe: oc
    .route({
      method: 'POST',
      path: '/subscribe',
      successStatus: 201,
      successDescription: 'Created subscription to webhook',
    })
    .input(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
}
