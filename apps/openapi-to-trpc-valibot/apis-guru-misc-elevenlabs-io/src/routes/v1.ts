import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getV1History: t.procedure.output(GetHistoryResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HistoryDelete: t.procedure
    .input(BodyDeleteHistoryItemsV1HistoryDeletePostSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDownload: t.procedure
    .input(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The text that will get converted into speech. Currently only English text is supported.',
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            VoiceSettingsResponseModelSchema,
            v.description(
              'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The text that will get converted into speech. Currently only English text is supported.',
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            VoiceSettingsResponseModelSchema,
            v.description(
              'Voice settings overriding stored setttings for the given voice. They are applied only on the given TTS request.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(UserResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserSubscription: t.procedure.output(ExtendedSubscriptionResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Voices: t.procedure.output(GetVoicesResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VoicesAdd: t.procedure.output(AddVoiceResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesSettingsDefault: t.procedure.output(VoiceSettingsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        with_settings: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set will return settings information corresponding to the voice, requires authorization.',
          ),
        ),
      }),
    )
    .output(VoiceResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceIdSamplesSampleId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSettings: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
      }),
    )
    .output(VoiceSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
        ),
        body: v.pipe(
          VoiceSettingsResponseModelSchema,
          v.description('The settings for a specific voice.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
