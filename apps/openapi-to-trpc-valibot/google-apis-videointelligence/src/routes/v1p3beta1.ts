import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
  GoogleLongrunningOperationSchema,
} from '../components'

const t = initTRPC.create()

export const v1p3beta1Router = t.router({
  postV1p3beta1VideosAnnotate: t.procedure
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
          features: v.pipe(
            v.array(
              v.picklist([
                'FEATURE_UNSPECIFIED',
                'LABEL_DETECTION',
                'SHOT_CHANGE_DETECTION',
                'EXPLICIT_CONTENT_DETECTION',
                'FACE_DETECTION',
                'SPEECH_TRANSCRIPTION',
                'TEXT_DETECTION',
                'OBJECT_TRACKING',
                'LOGO_RECOGNITION',
                'CELEBRITY_RECOGNITION',
                'PERSON_DETECTION',
              ]),
            ),
            v.description('Required. Requested video annotation features.'),
          ),
          inputContent: v.pipe(
            v.string(),
            v.description(
              'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
            ),
          ),
          inputUri: v.pipe(
            v.string(),
            v.description(
              "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
            ),
          ),
          locationId: v.pipe(
            v.string(),
            v.description(
              'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
            ),
          ),
          outputUri: v.pipe(
            v.string(),
            v.description(
              'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
            ),
          ),
          videoContext: v.pipe(
            GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
            v.description('Additional video context and/or feature-specific parameters.'),
          ),
        }),
      ),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
