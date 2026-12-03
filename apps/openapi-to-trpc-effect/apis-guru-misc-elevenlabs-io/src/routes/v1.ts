import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddVoiceResponseModelSchema,
  BodyDeleteHistoryItemsV1HistoryDeletePostSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  ExtendedSubscriptionResponseModelSchema,
  GetHistoryResponseModelSchema,
  GetVoicesResponseModelSchema,
  UserResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSettingsResponseModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1History: t.procedure
    .output(Schema.toStandardSchemaV1(GetHistoryResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDeleteHistoryItemsV1HistoryDeletePostSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDownload: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          text: Schema.String.annotate({
            description:
              'The text that will get converted into speech. Currently only English text is supported.',
          }),
          voice_settings: Schema.optionalKey(
            VoiceSettingsResponseModelSchema.annotate({
              description:
                'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          text: Schema.String.annotate({
            description:
              'The text that will get converted into speech. Currently only English text is supported.',
          }),
          voice_settings: Schema.optionalKey(
            VoiceSettingsResponseModelSchema.annotate({
              description:
                'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(Schema.toStandardSchemaV1(UserResponseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserSubscription: t.procedure
    .output(Schema.toStandardSchemaV1(ExtendedSubscriptionResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .output(Schema.toStandardSchemaV1(GetVoicesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesAdd: t.procedure
    .output(Schema.toStandardSchemaV1(AddVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesSettingsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          with_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set will return settings information corresponding to the voice, requires authorization.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceIdSamplesSampleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          }),
          body: VoiceSettingsResponseModelSchema.annotate({
            description: 'The settings for a specific voice.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
