import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
  ListInputRoutingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const inputRoutingsRouter = t.router({
  postInputRoutings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
