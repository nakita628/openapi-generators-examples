import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

export const postV3LogPlayerReports = os
  .route({
    method: 'POST',
    path: '/v3:logPlayerReports',
    tags: ['v3'],
    description:
      'Logs bad playable location reports submitted by players. Reports are not partially saved; either all reports are saved and this request succeeds, or no reports are saved, and this request fails.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientInfo?': GoogleMapsUnityClientInfoSchema,
      'playerReports?': type(GoogleMapsPlayablelocationsV3PlayerReportSchema)
        .array()
        .describe(
          'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
        ),
      'requestId?': type('string').describe(
        'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
      ),
    }),
  )
  .output(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
