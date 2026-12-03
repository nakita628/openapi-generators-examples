import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpotInstanceRequestIdSchema } from '../components'

export const getActionCancelSpotInstanceRequests = os
  .route({
    method: 'GET',
    path: '/#Action=CancelSpotInstanceRequests',
    description:
      '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      SpotInstanceRequestId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SpotInstanceRequestIdSchema).and('unknown')).array(),
      ),
      Action: type("'CancelSpotInstanceRequests'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelSpotInstanceRequests = os
  .route({
    method: 'POST',
    path: '/#Action=CancelSpotInstanceRequests',
    description:
      '<p>Cancels one or more Spot Instance requests.</p> <important> <p>Canceling a Spot Instance request does not terminate running Spot Instances associated with the request.</p> </important>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CancelSpotInstanceRequests'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
