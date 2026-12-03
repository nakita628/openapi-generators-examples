import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AudioConfigSchema,
  ListOperationsResponseSchema,
  ListVoicesResponseSchema,
  OperationSchema,
  SynthesisInputSchema,
  SynthesizeSpeechResponseSchema,
  VoiceSelectionParamsSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  postV1beta1TextSynthesize: t.procedure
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
          audioConfig: v.pipe(
            AudioConfigSchema,
            v.description('Required. The configuration of the synthesized audio.'),
          ),
          enableTimePointing: v.pipe(
            v.array(v.picklist(['TIMEPOINT_TYPE_UNSPECIFIED', 'SSML_MARK'])),
            v.description('Whether and what timepoints are returned in the response.'),
          ),
          input: v.pipe(
            SynthesisInputSchema,
            v.description('Required. The Synthesizer requires either plain text or SSML as input.'),
          ),
          voice: v.pipe(
            VoiceSelectionParamsSchema,
            v.description('Required. The desired voice of the synthesized audio.'),
          ),
        }),
      ),
    )
    .output(SynthesizeSpeechResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Voices: t.procedure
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
          languageCode: v.string(),
        }),
      ),
    )
    .output(ListVoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentSynthesizeLongAudio: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        audioConfig: v.optional(
          v.pipe(
            AudioConfigSchema,
            v.description('Required. The configuration of the synthesized audio.'),
          ),
        ),
        input: v.optional(
          v.pipe(
            SynthesisInputSchema,
            v.description(
              'Required. The Synthesizer requires either plain text or SSML as input. While Long Audio is in preview, SSML is temporarily unsupported.',
            ),
          ),
        ),
        outputGcsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Specifies a Cloud Storage URI for the synthesis results. Must be specified in the format: `gs://bucket_name/object_name`, and the bucket must already exist.',
            ),
          ),
        ),
        voice: v.optional(
          v.pipe(
            VoiceSelectionParamsSchema,
            v.description('Required. The desired voice of the synthesized audio.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
