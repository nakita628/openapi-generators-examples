import { initTRPC, TRPCError } from '@trpc/server'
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
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        record_index: v.optional(v.pipe(v.number(), v.integer()), 0),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        conversation_uuid: v.optional(ConversationUuidSchema),
      }),
    )
    .output(GetCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .input(v.union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]))
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUuid: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(GetCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuid: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        body: v.union([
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
      v.object({
        uuid: v.string(),
        digits: v.optional(
          v.pipe(v.string(), v.description('The digits to send'), v.metadata({ examples: [1713] })),
        ),
      }),
    )
    .output(DTMFResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidStream: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        level: v.pipe(
          v.optional(v.string(), '0'),
          v.description(
            'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
          ),
          v.metadata({ examples: ['0.4'] }),
        ),
        loop: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('the number of times to play the file, 0 for infinite'),
        ),
        stream_url: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['https://example.com/waiting.mp3']] }),
        ),
      }),
    )
    .output(StartStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidStream: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUuidTalk: t.procedure
    .input(
      v.object({
        uuid: v.string(),
        language: v.optional(LanguageSchema),
        level: v.pipe(
          v.optional(v.string(), '0'),
          v.description(
            'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
          ),
          v.metadata({ examples: ['0.4'] }),
        ),
        loop: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The number of times to repeat the text the file, 0 for infinite'),
        ),
        premium: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUuidTalk: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(StopTalkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
