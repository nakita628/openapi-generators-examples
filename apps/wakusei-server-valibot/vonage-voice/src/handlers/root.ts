import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConversationUuidSchema,
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  CreateCallResponseSchema,
  DTMFResponseSchema,
  GetCallResponseSchema,
  GetCallsResponseSchema,
  LanguageSchema,
  StartStreamResponseSchema,
  StartTalkResponseSchema,
  StopStreamResponseSchema,
  StopTalkResponseSchema,
  StyleSchema,
  VoiceNameSchema,
} from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Calls'],
    summary: 'Get details of your calls',
    description: 'Get details of your calls',
  })
  .input(
    v.object({
      status: v.optional(
        v.pipe(
          v.picklist([
            'started',
            'ringing',
            'answered',
            'machine',
            'completed',
            'busy',
            'cancelled',
            'failed',
            'rejected',
            'timeout',
            'unanswered',
          ]),
          v.metadata({ examples: ['started'] }),
        ),
      ),
      date_start: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
        ),
      ),
      date_end: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2016-11-14T07:45:14Z'] }),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      record_index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
      conversation_uuid: v.optional(ConversationUuidSchema),
    }),
  )
  .output(GetCallsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Calls'],
    summary: 'Create an outbound call',
    description: 'Create an outbound Call',
    successStatus: 201,
  })
  .input(v.union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]))
  .output(CreateCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUuid = os
  .route({
    method: 'GET',
    path: '/{uuid}',
    tags: ['Calls'],
    summary: 'Get detail of a specific call',
    description: 'Get detail of a specific call',
    successDescription: 'Ok',
  })
  .input(v.object({ uuid: v.string() }))
  .output(GetCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUuid = os
  .route({
    method: 'PUT',
    path: '/{uuid}',
    tags: ['Calls'],
    summary: 'Modify an in progress call',
    description: 'Modify an in progress call',
    successStatus: 204,
  })
  .input(v.object({ uuid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUuidDtmf = os
  .route({
    method: 'PUT',
    path: '/{uuid}/dtmf',
    tags: ['Play DTMF'],
    summary: 'Play DTMF tones into a call',
    description: 'Play DTMF tones into a call',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      uuid: v.string(),
      digits: v.optional(
        v.pipe(v.string(), v.description('The digits to send'), v.metadata({ examples: [1713] })),
      ),
    }),
  )
  .output(DTMFResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUuidStream = os
  .route({
    method: 'PUT',
    path: '/{uuid}/stream',
    tags: ['Stream Audio'],
    summary: 'Play an audio file into a call',
    description: 'Play an audio file into a call',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      uuid: v.string(),
      level: v.optional(
        v.pipe(
          v.optional(v.string(), '0'),
          v.description(
            'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
          ),
          v.metadata({ examples: ['0.4'] }),
        ),
      ),
      loop: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('the number of times to play the file, 0 for infinite'),
        ),
      ),
      stream_url: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['https://example.com/waiting.mp3']] }),
      ),
    }),
  )
  .output(StartStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUuidStream = os
  .route({
    method: 'DELETE',
    path: '/{uuid}/stream',
    tags: ['Stream Audio'],
    summary: 'Stop playing an audio file into a call',
    description: 'Stop playing an audio file into a call',
    successDescription: 'Ok',
  })
  .input(v.object({ uuid: v.string() }))
  .output(StopStreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUuidTalk = os
  .route({
    method: 'PUT',
    path: '/{uuid}/talk',
    tags: ['Play TTS'],
    summary: 'Play text to speech into a call',
    description: 'Play text to speech into a call',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      uuid: v.string(),
      language: v.optional(LanguageSchema),
      level: v.optional(
        v.pipe(
          v.optional(v.string(), '0'),
          v.description(
            'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
          ),
          v.metadata({ examples: ['0.4'] }),
        ),
      ),
      loop: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The number of times to repeat the text the file, 0 for infinite'),
        ),
      ),
      premium: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
          ),
        ),
      ),
      style: v.optional(StyleSchema),
      text: v.pipe(
        v.string(),
        v.description('The text to read'),
        v.metadata({ examples: ['Hello. How are you today?'] }),
      ),
      voice_name: v.optional(VoiceNameSchema),
    }),
  )
  .output(StartTalkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUuidTalk = os
  .route({
    method: 'DELETE',
    path: '/{uuid}/talk',
    tags: ['Play TTS'],
    summary: 'Stop text to speech in a call',
    description: 'Stop text to speech in a call',
    successDescription: 'Ok',
  })
  .input(v.object({ uuid: v.string() }))
  .output(StopTalkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
