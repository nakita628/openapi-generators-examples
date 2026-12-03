import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Calls'],
      summary: 'Get details of your calls',
      description: 'Get details of your calls',
    })
    .input(
      z.object({
        status: z
          .enum([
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
          ])
          .meta({ examples: ['started'] })
          .exactOptional(),
        date_start: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2016-11-14T07:45:14Z'] })
          .exactOptional(),
        date_end: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2016-11-14T07:45:14Z'] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        record_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        conversation_uuid: ConversationUuidSchema.exactOptional(),
      }),
    )
    .output(GetCallsResponseSchema),
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Calls'],
      summary: 'Create an outbound call',
      description: 'Create an outbound Call',
      successStatus: 201,
    })
    .input(z.xor([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]))
    .output(CreateCallResponseSchema),
  getUuid: oc
    .route({
      method: 'GET',
      path: '/{uuid}',
      tags: ['Calls'],
      summary: 'Get detail of a specific call',
      description: 'Get detail of a specific call',
      successDescription: 'Ok',
    })
    .input(z.object({ uuid: z.string() }))
    .output(GetCallResponseSchema),
  putUuid: oc
    .route({
      method: 'PUT',
      path: '/{uuid}',
      tags: ['Calls'],
      summary: 'Modify an in progress call',
      description: 'Modify an in progress call',
      successStatus: 204,
    })
    .input(z.object({ uuid: z.string() })),
  putUuidDtmf: oc
    .route({
      method: 'PUT',
      path: '/{uuid}/dtmf',
      tags: ['Play DTMF'],
      summary: 'Play DTMF tones into a call',
      description: 'Play DTMF tones into a call',
      successDescription: 'Ok',
    })
    .input(
      z.object({
        uuid: z.string(),
        digits: z
          .string()
          .meta({ description: 'The digits to send', examples: [1713] })
          .exactOptional(),
      }),
    )
    .output(DTMFResponseSchema),
  putUuidStream: oc
    .route({
      method: 'PUT',
      path: '/{uuid}/stream',
      tags: ['Stream Audio'],
      summary: 'Play an audio file into a call',
      description: 'Play an audio file into a call',
      successDescription: 'Ok',
    })
    .input(
      z.object({
        uuid: z.string(),
        level: z
          .string()
          .default('0')
          .meta({
            description:
              'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
            examples: ['0.4'],
          })
          .exactOptional(),
        loop: z
          .int()
          .default(1)
          .meta({ description: 'the number of times to play the file, 0 for infinite' })
          .exactOptional(),
        stream_url: z.array(z.string()).meta({ examples: [['https://example.com/waiting.mp3']] }),
      }),
    )
    .output(StartStreamResponseSchema),
  deleteUuidStream: oc
    .route({
      method: 'DELETE',
      path: '/{uuid}/stream',
      tags: ['Stream Audio'],
      summary: 'Stop playing an audio file into a call',
      description: 'Stop playing an audio file into a call',
      successDescription: 'Ok',
    })
    .input(z.object({ uuid: z.string() }))
    .output(StopStreamResponseSchema),
  putUuidTalk: oc
    .route({
      method: 'PUT',
      path: '/{uuid}/talk',
      tags: ['Play TTS'],
      summary: 'Play text to speech into a call',
      description: 'Play text to speech into a call',
      successDescription: 'Ok',
    })
    .input(
      z.object({
        uuid: z.string(),
        language: LanguageSchema.exactOptional(),
        level: z
          .string()
          .default('0')
          .meta({
            description:
              'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
            examples: ['0.4'],
          })
          .exactOptional(),
        loop: z
          .int()
          .default(1)
          .meta({ description: 'The number of times to repeat the text the file, 0 for infinite' })
          .exactOptional(),
        premium: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
          })
          .exactOptional(),
        style: StyleSchema.exactOptional(),
        text: z
          .string()
          .meta({ description: 'The text to read', examples: ['Hello. How are you today?'] }),
        voice_name: VoiceNameSchema.exactOptional(),
      }),
    )
    .output(StartTalkResponseSchema),
  deleteUuidTalk: oc
    .route({
      method: 'DELETE',
      path: '/{uuid}/talk',
      tags: ['Play TTS'],
      summary: 'Stop text to speech in a call',
      description: 'Stop text to speech in a call',
      successDescription: 'Ok',
    })
    .input(z.object({ uuid: z.string() }))
    .output(StopTalkResponseSchema),
}
