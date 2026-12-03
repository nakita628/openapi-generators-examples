import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      inputIdentifier: v.pipe(
        v.partial(
          v.object({
            iotEventsInputIdentifier: v.intersect([
              IotEventsInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifier of the input routed to AWS IoT Events. '),
              ),
            ]),
            iotSiteWiseInputIdentifier: v.intersect([
              IotSiteWiseInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
              ),
            ]),
          }),
        ),
        v.description(' The identifer of the input. '),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          v.description(' The maximum number of results to be returned per request. '),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(' The token that you can use to return the next set of results. '),
        ),
      ),
    }),
  )
  .output(ListInputRoutingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
