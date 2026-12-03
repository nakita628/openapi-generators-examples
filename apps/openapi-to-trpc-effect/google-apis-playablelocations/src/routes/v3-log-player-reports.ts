import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v3LogPlayerReportsRouter = t.router({
  postV3LogPlayerReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          clientInfo: Schema.optionalKey(
            GoogleMapsUnityClientInfoSchema.annotate({
              description:
                'Required. Information about the client device (for example, device model and operating system).',
            }),
          ),
          playerReports: Schema.optionalKey(
            Schema.Array(GoogleMapsPlayablelocationsV3PlayerReportSchema).annotate({
              description:
                'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
            }),
          ),
          requestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
