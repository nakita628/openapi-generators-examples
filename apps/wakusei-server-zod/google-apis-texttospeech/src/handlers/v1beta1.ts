import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AudioConfigSchema,
  ListOperationsResponseSchema,
  ListVoicesResponseSchema,
  OperationSchema,
  SynthesisInputSchema,
  SynthesizeSpeechResponseSchema,
  VoiceSelectionParamsSchema,
} from '../components'

export const postV1beta1TextSynthesize = os
  .route({
    method: 'POST',
    path: '/v1beta1/text:synthesize',
    tags: ['text'],
    description:
      'Synthesizes speech synchronously: receive results after all text input has been processed.',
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
      audioConfig: AudioConfigSchema.exactOptional(),
      enableTimePointing: z
        .array(z.enum(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK']))
        .meta({ description: 'Whether and what timepoints are returned in the response.' })
        .exactOptional(),
      input: SynthesisInputSchema.exactOptional(),
      voice: VoiceSelectionParamsSchema.exactOptional(),
    }),
  )
  .output(SynthesizeSpeechResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1Voices = os
  .route({
    method: 'GET',
    path: '/v1beta1/voices',
    tags: ['voices'],
    description: 'Returns a list of Voice supported for synthesis.',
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
      languageCode: z.string().exactOptional(),
    }),
  )
  .output(ListVoicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description:
      'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentSynthesizeLongAudio = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}:synthesizeLongAudio',
    tags: ['projects'],
    description: 'Synthesizes long form text asynchronously.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      audioConfig: AudioConfigSchema.exactOptional(),
      input: SynthesisInputSchema.exactOptional(),
      outputGcsUri: z
        .string()
        .meta({
          description:
            'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
        })
        .exactOptional(),
      voice: VoiceSelectionParamsSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
