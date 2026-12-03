import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v3LogPlayerReportsRouter = t.router({
  postV3LogPlayerReports: t.procedure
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
              'Required. Information about the client device (for example, device model and operating system).',
            ),
          ),
          playerReports: v.pipe(
            v.array(GoogleMapsPlayablelocationsV3PlayerReportSchema),
            v.description(
              'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
            ),
          ),
          requestId: v.pipe(
            v.string(),
            v.description(
              'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
            ),
          ),
        }),
      ),
    )
    .output(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
