import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSpotDatafeedSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSpotDatafeedSubscription',
    description: 'Deletes the data feed for Spot Instances.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteSpotDatafeedSubscription'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSpotDatafeedSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSpotDatafeedSubscription',
    description: 'Deletes the data feed for Spot Instances.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteSpotDatafeedSubscription'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
