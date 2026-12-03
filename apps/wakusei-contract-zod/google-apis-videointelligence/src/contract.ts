import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleCloudVideointelligenceV1p3beta1VideoContextSchema,
  GoogleLongrunningOperationSchema,
} from './components'

export const contract = {
  postV1p3beta1VideosAnnotate: oc
    .route({
      method: 'POST',
      path: '/v1p3beta1/videos:annotate',
      tags: ['videos'],
      description:
        'Performs asynchronous video annotation. Progress and results can be retrieved through the `google.longrunning.Operations` interface. `Operation.metadata` contains `AnnotateVideoProgress` (progress). `Operation.response` contains `AnnotateVideoResponse` (results).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        features: z
          .array(
            z.enum([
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
          )
          .meta({ description: 'Required. Requested video annotation features.' })
          .exactOptional(),
        inputContent: z
          .string()
          .meta({
            description:
              'The video data bytes. If unset, the input video(s) should be specified via the `input_uri`. If set, `input_uri` must be unset.',
          })
          .exactOptional(),
        inputUri: z
          .string()
          .meta({
            description:
              "Input video location. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. URIs must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints). To identify multiple videos, a video URI may include wildcards in the `object-id`. Supported wildcards: '*' to match 0 or more characters; '?' to match 1 character. If unset, the input video should be embedded in the request as `input_content`. If set, `input_content` must be unset.",
          })
          .exactOptional(),
        locationId: z
          .string()
          .meta({
            description:
              'Optional. Cloud region where annotation should take place. Supported cloud regions are: `us-east1`, `us-west1`, `europe-west1`, `asia-east1`. If no region is specified, the region will be determined based on video file location.',
          })
          .exactOptional(),
        outputUri: z
          .string()
          .meta({
            description:
              'Optional. Location where the output (in JSON format) should be stored. Currently, only [Cloud Storage](https://cloud.google.com/storage/) URIs are supported. These must be specified in the following format: `gs://bucket-id/object-id` (other URI formats return google.rpc.Code.INVALID_ARGUMENT). For more information, see [Request URIs](https://cloud.google.com/storage/docs/request-endpoints).',
          })
          .exactOptional(),
        videoContext: GoogleCloudVideointelligenceV1p3beta1VideoContextSchema.exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
}
