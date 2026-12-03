import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
  ListInputRoutingsResponseSchema,
} from '../components'

export const postInputRoutings = os
  .route({
    method: 'POST',
    path: '/input-routings',
    description: ' Lists one or more input routings. ',
    successDescription: 'Success',
  })
  .input(
    type({
      inputIdentifier: type({
        'iotEventsInputIdentifier?': type(IotEventsInputIdentifierSchema).and(
          type('unknown').describe(' The identifier of the input routed to AWS IoT Events. '),
        ),
        'iotSiteWiseInputIdentifier?': type(IotSiteWiseInputIdentifierSchema).and(
          type('unknown').describe(' The identifer of the input routed from AWS IoT SiteWise. '),
        ),
      }).describe(' The identifer of the input. '),
      'maxResults?': type('number.integer >= 1 & number.integer <= 250').describe(
        ' The maximum number of results to be returned per request. ',
      ),
      'nextToken?': type('string').describe(
        ' The token that you can use to return the next set of results. ',
      ),
    }),
  )
  .output(ListInputRoutingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
