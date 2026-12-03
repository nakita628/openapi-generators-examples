import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'status?': type(
        "'started' | 'ringing' | 'answered' | 'machine' | 'completed' | 'busy' | 'cancelled' | 'failed' | 'rejected' | 'timeout' | 'unanswered'",
      ),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'record_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type("'asc' | 'desc'"),
      'conversation_uuid?': ConversationUuidSchema,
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
  .input(type(CreateCallRequestNccoSchema).or(CreateCallRequestAnswerUrlSchema))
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
  .input(type({ uuid: type('string') }))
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
  .input(type({ uuid: type('string') }))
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
  .input(type({ uuid: type('string'), 'digits?': type('string').describe('The digits to send') }))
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
    type({
      uuid: type('string'),
      'level?': type('string').describe(
        'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
      ),
      'loop?': type('number.integer').describe(
        'the number of times to play the file, 0 for infinite',
      ),
      stream_url: type('string[]'),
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
  .input(type({ uuid: type('string') }))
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
    type({
      uuid: type('string'),
      'language?': LanguageSchema,
      'level?': type('string').describe(
        'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
      ),
      'loop?': type('number.integer').describe(
        'The number of times to repeat the text the file, 0 for infinite',
      ),
      'premium?': type('boolean').describe(
        'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
      ),
      'style?': StyleSchema,
      text: type('string').describe('The text to read'),
      'voice_name?': VoiceNameSchema,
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
  .input(type({ uuid: type('string') }))
  .output(StopTalkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
