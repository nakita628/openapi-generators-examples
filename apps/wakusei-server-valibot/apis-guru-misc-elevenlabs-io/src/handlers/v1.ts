import { os } from '@orpc/server'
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

export const getV1History = os
  .route({
    method: 'GET',
    path: '/v1/history',
    tags: ['history'],
    summary: 'Get Generated Items',
    description: 'Returns metadata about all your generated audio.',
    successDescription: 'Successful Response',
  })
  .output(GetHistoryResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HistoryDelete = os
  .route({
    method: 'POST',
    path: '/v1/history/delete',
    tags: ['history'],
    summary: 'Delete History Items',
    description: 'Delete a number of history items by their IDs.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(BodyDeleteHistoryItemsV1HistoryDeletePostSchema)
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HistoryDownload = os
  .route({
    method: 'POST',
    path: '/v1/history/download',
    tags: ['history'],
    summary: 'Download History Items',
    description:
      'Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.',
    successDescription: 'Successful Response',
  })
  .input(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1HistoryHistoryItemId = os
  .route({
    method: 'DELETE',
    path: '/v1/history/{history_item_id}',
    tags: ['history'],
    summary: 'Delete History Item',
    description: 'Delete a history item by its ID',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HistoryHistoryItemIdAudio = os
  .route({
    method: 'GET',
    path: '/v1/history/{history_item_id}/audio',
    tags: ['history'],
    summary: 'Get Audio From History Item',
    description: 'Returns the audio of an history item.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TextToSpeechVoiceId = os
  .route({
    method: 'POST',
    path: '/v1/text-to-speech/{voice_id}',
    tags: ['text-to-speech'],
    summary: 'Text To Speech',
    description: 'Converts text into speech using a voice of your choice and returns audio.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TextToSpeechVoiceIdStream = os
  .route({
    method: 'POST',
    path: '/v1/text-to-speech/{voice_id}/stream',
    tags: ['text-to-speech'],
    summary: 'Text To Speech',
    description:
      'Converts text into speech using a voice of your choice and returns audio as an audio stream.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1User = os
  .route({
    method: 'GET',
    path: '/v1/user',
    tags: ['user'],
    summary: 'Get User Info',
    description: 'Gets information about the user',
    successDescription: 'Successful Response',
  })
  .output(UserResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UserSubscription = os
  .route({
    method: 'GET',
    path: '/v1/user/subscription',
    tags: ['user'],
    summary: 'Get User Subscription Info',
    description: 'Gets extended information about the users subscription',
    successDescription: 'Successful Response',
  })
  .output(ExtendedSubscriptionResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Voices = os
  .route({
    method: 'GET',
    path: '/v1/voices',
    tags: ['voices'],
    summary: 'Get Voices',
    description: 'Gets a list of all available voices for a user.',
    successDescription: 'Successful Response',
  })
  .output(GetVoicesResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VoicesAdd = os
  .route({
    method: 'POST',
    path: '/v1/voices/add',
    tags: ['voices'],
    summary: 'Add Voice',
    description: 'Add a new voice to your collection of voices in VoiceLab.',
    successDescription: 'Successful Response',
  })
  .output(AddVoiceResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VoicesSettingsDefault = os
  .route({
    method: 'GET',
    path: '/v1/voices/settings/default',
    tags: ['voices'],
    summary: 'Get Default Voice Settings.',
    description:
      'Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
    successDescription: 'Successful Response',
  })
  .output(VoiceSettingsResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VoicesVoiceId = os
  .route({
    method: 'GET',
    path: '/v1/voices/{voice_id}',
    tags: ['voices'],
    summary: 'Get Voice',
    description: 'Returns metadata about a specific voice.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      voice_id: v.pipe(
        v.string(),
        v.description(
          'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
        ),
      ),
      with_settings: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If set will return settings information corresponding to the voice, requires authorization.',
          ),
        ),
      ),
    }),
  )
  .output(VoiceResponseModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1VoicesVoiceId = os
  .route({
    method: 'DELETE',
    path: '/v1/voices/{voice_id}',
    tags: ['voices'],
    summary: 'Delete Voice',
    description: 'Deletes a voice by its ID.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VoicesVoiceIdEdit = os
  .route({
    method: 'POST',
    path: '/v1/voices/{voice_id}/edit',
    tags: ['voices'],
    summary: 'Edit Voice',
    description: 'Edit a voice created by you.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1VoicesVoiceIdSamplesSampleId = os
  .route({
    method: 'DELETE',
    path: '/v1/voices/{voice_id}/samples/{sample_id}',
    tags: ['samples'],
    summary: 'Delete Sample',
    description: 'Removes a sample by its ID.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VoicesVoiceIdSamplesSampleIdAudio = os
  .route({
    method: 'GET',
    path: '/v1/voices/{voice_id}/samples/{sample_id}/audio',
    tags: ['samples'],
    summary: 'Get Audio From Sample',
    description: 'Returns the audio corresponding to a sample attached to a voice.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1VoicesVoiceIdSettings = os
  .route({
    method: 'GET',
    path: '/v1/voices/{voice_id}/settings',
    tags: ['voices'],
    summary: 'Get Voice Settings',
    description:
      'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VoicesVoiceIdSettingsEdit = os
  .route({
    method: 'POST',
    path: '/v1/voices/{voice_id}/settings/edit',
    tags: ['voices'],
    summary: 'Edit Voice Settings',
    description:
      'Edit your settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
    successDescription: 'Successful Response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
