import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CallControlCommandResultSchema,
  CallRequestSchema,
  CallSchema,
  CustomSipHeaderSchema,
  LoopcountSchema,
} from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  postCalls: t.procedure
    .input(CallRequestSchema)
    .output(z.object({ data: CallSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallControlId: t.procedure
    .input(z.object({ call_control_id: z.string() }))
    .output(z.object({ data: CallSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsAnswer: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        billing_group_id: z
          .uuid()
          .meta({
            description:
              'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
            examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({
            description:
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            examples: ['https://www.example.com/server-b/'],
          })
          .exactOptional(),
        webhook_url_method: z
          .enum(['POST', 'GET'])
          .default('POST')
          .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsBridge: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        park_after_unbridge: z
          .string()
          .meta({
            description:
              'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
            examples: ['self'],
          })
          .exactOptional(),
        queue: z
          .string()
          .meta({
            description:
              "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
            examples: ['support'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsEnqueue: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        max_size: z
          .int()
          .default(100)
          .meta({
            description:
              "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
            examples: [200],
          })
          .exactOptional(),
        max_wait_time_secs: z
          .int()
          .meta({
            description:
              'The number of seconds after which the call will be removed from the queue.',
            examples: [600],
          })
          .exactOptional(),
        queue_name: z
          .string()
          .meta({
            description:
              "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
            examples: ['tier_1_support'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStart: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        rx: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
            examples: ['192.0.2.1:9000'],
          })
          .exactOptional(),
        stream_type: z
          .enum(['raw', 'decrypted'])
          .default('raw')
          .meta({
            description:
              'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
            examples: ['decrypted'],
          })
          .exactOptional(),
        target: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
            examples: ['udp:192.0.2.1:9000'],
          })
          .exactOptional(),
        tx: z
          .string()
          .meta({
            description:
              "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
            examples: ['192.0.2.1:9001'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStop: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherStop: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingAudio: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        inter_digit_timeout_millis: z
          .int32()
          .default(5000)
          .meta({
            description: 'The number of milliseconds to wait for input between digits.',
            examples: [10000],
          })
          .exactOptional(),
        invalid_audio_url: z
          .string()
          .meta({
            description:
              "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
            examples: ['http://example.com/invalid.wav'],
          })
          .exactOptional(),
        invalid_media_name: z
          .string()
          .meta({
            description:
              "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        maximum_digits: z
          .int32()
          .default(128)
          .meta({
            description:
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            examples: [10],
          })
          .exactOptional(),
        maximum_tries: z
          .int32()
          .default(3)
          .meta({
            description:
              'The maximum number of times the file should be played if there is no input from the user on the call.',
            examples: [3],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        minimum_digits: z
          .int32()
          .default(1)
          .meta({
            description:
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            examples: [1],
          })
          .exactOptional(),
        terminating_digit: z
          .string()
          .default('#')
          .meta({
            description:
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            examples: ['#'],
          })
          .exactOptional(),
        timeout_millis: z
          .int32()
          .default(60000)
          .meta({
            description:
              'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
            examples: [60000],
          })
          .exactOptional(),
        valid_digits: z
          .string()
          .default('0123456789#*')
          .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingSpeak: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        inter_digit_timeout_millis: z
          .int32()
          .default(5000)
          .meta({
            description: 'The number of milliseconds to wait for input between digits.',
            examples: [10000],
          })
          .exactOptional(),
        invalid_payload: z
          .string()
          .meta({
            description:
              "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
            examples: ['Say this on the call'],
          })
          .exactOptional(),
        language: z
          .enum([
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          ])
          .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
        maximum_digits: z
          .int32()
          .default(128)
          .meta({
            description:
              'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
            examples: [10],
          })
          .exactOptional(),
        maximum_tries: z
          .int32()
          .default(3)
          .meta({
            description:
              'The maximum number of times that a file should be played back if there is no input from the user on the call.',
            examples: [3],
          })
          .exactOptional(),
        minimum_digits: z
          .int32()
          .default(1)
          .meta({
            description:
              'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
            examples: [1],
          })
          .exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this on the call'],
          }),
        payload_type: z
          .enum(['text', 'ssml'])
          .default('text')
          .meta({
            description:
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            examples: ['ssml'],
          })
          .exactOptional(),
        service_level: z
          .enum(['basic', 'premium'])
          .default('premium')
          .meta({
            description:
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            examples: ['premium'],
          })
          .exactOptional(),
        terminating_digit: z
          .string()
          .default('#')
          .meta({
            description:
              'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
            examples: ['#'],
          })
          .exactOptional(),
        timeout_millis: z
          .int32()
          .default(60000)
          .meta({
            description:
              'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
            examples: [60000],
          })
          .exactOptional(),
        valid_digits: z
          .string()
          .default('0123456789#*')
          .meta({ description: 'A list of all digits accepted as valid.', examples: ['123'] })
          .exactOptional(),
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak back the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsHangup: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsLeaveQueue: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStart: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        loop: LoopcountSchema.default(1)
          .meta({
            description:
              'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
            examples: ['infinity'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        overlay: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
            examples: [true],
          })
          .exactOptional(),
        stop: z
          .string()
          .default('all')
          .meta({
            description:
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            examples: ['current'],
          })
          .exactOptional(),
        target_legs: z
          .string()
          .default('self')
          .meta({
            description:
              'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
            examples: ['self'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStop: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        stop: z
          .string()
          .default('all')
          .meta({
            description:
              'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
            examples: ['current'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordPause: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordResume: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStart: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        channels: z
          .enum(['single', 'dual'])
          .meta({
            description:
              'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
            examples: ['single'],
          }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        format: z
          .enum(['wav', 'mp3'])
          .meta({
            description:
              'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
            examples: ['mp3'],
          }),
        max_length: z
          .int32()
          .default(0)
          .meta({
            description:
              'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
            examples: [100],
          })
          .exactOptional(),
        play_beep: z
          .boolean()
          .meta({
            description: 'If enabled, a beep sound will be played at the start of a recording.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStop: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRefer: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        custom_headers: z
          .array(CustomSipHeaderSchema)
          .meta({
            description: 'Custom headers to be added to the SIP INVITE.',
            examples: [
              [
                { name: 'head_1', value: 'val_1' },
                { name: 'head_2', value: 'val_2' },
              ],
            ],
          })
          .exactOptional(),
        sip_address: z
          .string()
          .meta({
            description: 'The SIP URI to which the call will be referred to.',
            examples: ['sip:username@sip.non-telnyx-address.com'],
          }),
        sip_auth_password: z
          .string()
          .meta({ description: 'SIP Authentication password used for SIP challenges.' })
          .exactOptional(),
        sip_auth_username: z
          .string()
          .meta({ description: 'SIP Authentication username used for SIP challenges.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsReject: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        cause: z
          .enum(['CALL_REJECTED', 'USER_BUSY'])
          .meta({ description: 'Cause for call rejection.', examples: ['USER_BUSY'] }),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSendDtmf: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        digits: z
          .string()
          .meta({
            description:
              'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
            examples: ['1www2WABCDw9'],
          }),
        duration_millis: z
          .int32()
          .default(250)
          .meta({
            description:
              'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
            examples: [500],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSpeak: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        language: z
          .enum([
            'arb',
            'cmn-CN',
            'cy-GB',
            'da-DK',
            'de-DE',
            'en-AU',
            'en-GB',
            'en-GB-WLS',
            'en-IN',
            'en-US',
            'es-ES',
            'es-MX',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'is-IS',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'nb-NO',
            'nl-NL',
            'pl-PL',
            'pt-BR',
            'pt-PT',
            'ro-RO',
            'ru-RU',
            'sv-SE',
            'tr-TR',
          ])
          .meta({ description: 'The language you want spoken.', examples: ['en-US'] }),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this on the call'],
          }),
        payload_type: z
          .enum(['text', 'ssml'])
          .default('text')
          .meta({
            description:
              'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
            examples: ['ssml'],
          })
          .exactOptional(),
        service_level: z
          .enum(['basic', 'premium'])
          .default('premium')
          .meta({
            description:
              'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
            examples: ['premium'],
          })
          .exactOptional(),
        stop: z
          .string()
          .meta({
            description:
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            examples: ['current'],
          })
          .exactOptional(),
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak back the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStart: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        language: z
          .enum(['de', 'en', 'es', 'fr', 'it', 'pl'])
          .default('en')
          .meta({ description: 'Language to use for speech recognition', examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStop: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTransfer: t.procedure
    .input(
      z.object({
        call_control_id: z.string(),
        answering_machine_detection: z
          .enum(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled'])
          .default('disabled')
          .meta({
            description:
              "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
          })
          .exactOptional(),
        answering_machine_detection_config: z
          .object({
            after_greeting_silence_millis: z
              .int32()
              .default(800)
              .meta({
                description:
                  'Silence duration threshold after a greeting message or voice for it be considered human.',
                examples: [1000],
              })
              .exactOptional(),
            between_words_silence_millis: z
              .int32()
              .default(50)
              .meta({
                description: 'Maximum threshold for silence between words.',
                examples: [100],
              })
              .exactOptional(),
            greeting_duration_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
                examples: [1500],
              })
              .exactOptional(),
            greeting_silence_duration_millis: z
              .int32()
              .default(1500)
              .meta({
                description:
                  'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
                examples: [2000],
              })
              .exactOptional(),
            greeting_total_analysis_time_millis: z
              .int32()
              .default(5000)
              .meta({
                description:
                  'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
                examples: [7500],
              })
              .exactOptional(),
            initial_silence_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'If initial silence duration is greater than this value, consider it a machine.',
                examples: [1800],
              })
              .exactOptional(),
            maximum_number_of_words: z
              .int32()
              .default(5)
              .meta({
                description:
                  'If number of detected words is greater than this value, consder it a machine.',
                examples: [3],
              })
              .exactOptional(),
            maximum_word_length_millis: z
              .int32()
              .default(3500)
              .meta({
                description:
                  'If a single word lasts longer than this threshold, consider it a machine.',
                examples: [2000],
              })
              .exactOptional(),
            silence_threshold: z
              .int32()
              .default(256)
              .meta({ description: 'Minimum noise threshold for any analysis.', examples: [512] })
              .exactOptional(),
            total_analysis_time_millis: z
              .int32()
              .default(3500)
              .meta({
                description: 'Maximum timeout threshold for overall detection.',
                examples: [5000],
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Optional configuration parameters to modify 'answering_machine_detection' performance.",
          })
          .exactOptional(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        custom_headers: z
          .array(CustomSipHeaderSchema)
          .meta({
            description: 'Custom headers to be added to the SIP INVITE.',
            examples: [
              [
                { name: 'head_1', value: 'val_1' },
                { name: 'head_2', value: 'val_2' },
              ],
            ],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
            examples: ['+18005550101'],
          })
          .exactOptional(),
        from_display_name: z
          .string()
          .meta({
            description:
              'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
            examples: ['Company Name'],
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        sip_auth_password: z
          .string()
          .meta({
            description: 'SIP Authentication password used for SIP challenges.',
            examples: ['password'],
          })
          .exactOptional(),
        sip_auth_username: z
          .string()
          .meta({
            description: 'SIP Authentication username used for SIP challenges.',
            examples: ['username'],
          })
          .exactOptional(),
        target_leg_client_state: z
          .string()
          .meta({
            description:
              'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
            examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'],
          })
          .exactOptional(),
        time_limit_secs: z
          .int32()
          .default(14400)
          .meta({
            description:
              'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
            examples: [600],
          })
          .exactOptional(),
        timeout_secs: z
          .int32()
          .default(30)
          .meta({
            description:
              'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
            examples: [60],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The DID or SIP URI to dial out and bridge to the given call.',
            examples: ['+18005550100 or sip:username@sip.telnyx.com'],
          }),
        webhook_url: z
          .string()
          .meta({
            description:
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            examples: ['https://www.example.com/server-b/'],
          })
          .exactOptional(),
        webhook_url_method: z
          .enum(['POST', 'GET'])
          .default('POST')
          .meta({ description: 'HTTP request type used for `webhook_url`.', examples: ['GET'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CallControlCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
