import { initTRPC, TRPCError } from '@trpc/server'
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
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
  VoiceNameSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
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
        page_size: z.int().min(1).max(100).default(10).exactOptional(),
        record_index: z.int().default(0).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        conversation_uuid: ConversationUuidSchema.exactOptional(),
      }),
    )
    .output(GetCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(z.xor([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]))
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUuid: t.procedure
    .input(z.object({ uuid: z.string() }))
    .output(GetCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuid: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        body: z.xor([
          UpdateCallRequestTransferNccoSchema,
          UpdateCallRequestTransferAnswerUrlSchema,
          UpdateCallRequestHangupSchema,
          UpdateCallRequestMuteSchema,
          UpdateCallRequestUnmuteSchema,
          UpdateCallRequestEarmuffSchema,
          UpdateCallRequestUnearmuffSchema,
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidDtmf: t.procedure
    .input(
      z.object({
        uuid: z.string(),
        digits: z
          .string()
          .meta({ description: 'The digits to send', examples: [1713] })
          .exactOptional(),
      }),
    )
    .output(DTMFResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidStream: t.procedure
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
    .output(StartStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidStream: t.procedure
    .input(z.object({ uuid: z.string() }))
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidTalk: t.procedure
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
    .output(StartTalkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidTalk: t.procedure
    .input(z.object({ uuid: z.string() }))
    .output(StopTalkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
