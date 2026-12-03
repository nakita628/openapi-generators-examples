import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetFederationTokenResponseSchema } from '../components'

export const getUserFederateInstanceId = os
  .route({
    method: 'GET',
    path: '/user/federate/{InstanceId}',
    description:
      "<p>Retrieves a token for federation.</p> <note> <p>This API doesn't support root users. If you try to invoke GetFederationToken with root credentials, an error message similar to the following one appears: </p> <p> <code>Provided identity: Principal: .... User: .... cannot be used for federation with Amazon Connect</code> </p> </note>",
    successDescription: 'Success',
  })
  .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
  .output(GetFederationTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
