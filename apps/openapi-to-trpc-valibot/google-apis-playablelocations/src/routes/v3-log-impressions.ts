import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleMapsPlayablelocationsV3ImpressionSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v3LogImpressionsRouter = t.router({
  postV3LogImpressions: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          clientInfo: v.pipe(
            GoogleMapsUnityClientInfoSchema,
            v.description(
              'Required. Information about the client device. For example, device model and operating system.',
            ),
          ),
          impressions: v.pipe(
            v.array(GoogleMapsPlayablelocationsV3ImpressionSchema),
            v.description(
              'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
            ),
          ),
          requestId: v.pipe(
            v.string(),
            v.description(
              'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
