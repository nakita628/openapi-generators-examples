import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      inputIdentifier: z
        .object({
          iotEventsInputIdentifier: z
            .intersection(
              IotEventsInputIdentifierSchema,
              z
                .any()
                .meta({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
            )
            .exactOptional(),
          iotSiteWiseInputIdentifier: z
            .intersection(
              IotSiteWiseInputIdentifierSchema,
              z
                .any()
                .meta({
                  description: ' The identifer of the input routed from AWS IoT SiteWise. ',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: ' The identifer of the input. ' }),
      maxResults: z
        .int()
        .min(1)
        .max(250)
        .meta({ description: ' The maximum number of results to be returned per request. ' })
        .exactOptional(),
      nextToken: z
        .string()
        .meta({ description: ' The token that you can use to return the next set of results. ' })
        .exactOptional(),
    }),
  )
  .output(ListInputRoutingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
