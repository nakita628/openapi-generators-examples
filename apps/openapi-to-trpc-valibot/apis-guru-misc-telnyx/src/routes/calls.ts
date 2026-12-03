import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ data: CallSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallControlId: t.procedure
    .input(v.object({ call_control_id: v.string() }))
    .output(v.partial(v.object({ data: CallSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsAnswer: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        billing_group_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
            ),
            v.metadata({ examples: ['f5586561-8ff0-4291-a0ac-84fe544797bd'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            ),
            v.metadata({ examples: ['https://www.example.com/server-b/'] }),
          ),
        ),
        webhook_url_method: v.pipe(
          v.optional(v.picklist(['POST', 'GET']), 'POST'),
          v.description('HTTP request type used for `webhook_url`.'),
          v.metadata({ examples: ['GET'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsBridge: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        park_after_unbridge: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
            ),
            v.metadata({ examples: ['self'] }),
          ),
        ),
        queue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
            ),
            v.metadata({ examples: ['support'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsEnqueue: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        max_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description(
            "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
          ),
          v.metadata({ examples: [200] }),
        ),
        max_wait_time_secs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seconds after which the call will be removed from the queue.',
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
        queue_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
            ),
            v.metadata({ examples: ['tier_1_support'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStart: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        rx: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
            ),
            v.metadata({ examples: ['192.0.2.1:9000'] }),
          ),
        ),
        stream_type: v.pipe(
          v.optional(v.picklist(['raw', 'decrypted']), 'raw'),
          v.description(
            'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
          ),
          v.metadata({ examples: ['decrypted'] }),
        ),
        target: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
            ),
            v.metadata({ examples: ['udp:192.0.2.1:9000'] }),
          ),
        ),
        tx: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
            ),
            v.metadata({ examples: ['192.0.2.1:9001'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsForkStop: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherStop: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingAudio: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        inter_digit_timeout_millis: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            5000,
          ),
          v.description('The number of milliseconds to wait for input between digits.'),
          v.metadata({ examples: [10000] }),
        ),
        invalid_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
            ),
            v.metadata({ examples: ['http://example.com/invalid.wav'] }),
          ),
        ),
        invalid_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        maximum_digits: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            128,
          ),
          v.description(
            'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
          ),
          v.metadata({ examples: [10] }),
        ),
        maximum_tries: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            3,
          ),
          v.description(
            'The maximum number of times the file should be played if there is no input from the user on the call.',
          ),
          v.metadata({ examples: [3] }),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        minimum_digits: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description(
            'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
          ),
          v.metadata({ examples: [1] }),
        ),
        terminating_digit: v.pipe(
          v.optional(v.string(), '#'),
          v.description(
            'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
          ),
          v.metadata({ examples: ['#'] }),
        ),
        timeout_millis: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            60000,
          ),
          v.description(
            'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
          ),
          v.metadata({ examples: [60000] }),
        ),
        valid_digits: v.pipe(
          v.optional(v.string(), '0123456789#*'),
          v.description('A list of all digits accepted as valid.'),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsGatherUsingSpeak: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        inter_digit_timeout_millis: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            5000,
          ),
          v.description('The number of milliseconds to wait for input between digits.'),
          v.metadata({ examples: [10000] }),
        ),
        invalid_payload: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
            ),
            v.metadata({ examples: ['Say this on the call'] }),
          ),
        ),
        language: v.pipe(
          v.picklist([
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
          ]),
          v.description('The language you want spoken.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        maximum_digits: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            128,
          ),
          v.description(
            'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
          ),
          v.metadata({ examples: [10] }),
        ),
        maximum_tries: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            3,
          ),
          v.description(
            'The maximum number of times that a file should be played back if there is no input from the user on the call.',
          ),
          v.metadata({ examples: [3] }),
        ),
        minimum_digits: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            1,
          ),
          v.description(
            'The minimum number of digits to fetch. This parameter has a minimum value of 1.',
          ),
          v.metadata({ examples: [1] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this on the call'] }),
        ),
        payload_type: v.pipe(
          v.optional(v.picklist(['text', 'ssml']), 'text'),
          v.description(
            'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
          ),
          v.metadata({ examples: ['ssml'] }),
        ),
        service_level: v.pipe(
          v.optional(v.picklist(['basic', 'premium']), 'premium'),
          v.description(
            'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
          ),
          v.metadata({ examples: ['premium'] }),
        ),
        terminating_digit: v.pipe(
          v.optional(v.string(), '#'),
          v.description(
            'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
          ),
          v.metadata({ examples: ['#'] }),
        ),
        timeout_millis: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            60000,
          ),
          v.description(
            'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
          ),
          v.metadata({ examples: [60000] }),
        ),
        valid_digits: v.pipe(
          v.optional(v.string(), '0123456789#*'),
          v.description('A list of all digits accepted as valid.'),
          v.metadata({ examples: ['123'] }),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak back the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsHangup: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsLeaveQueue: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStart: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        loop: v.pipe(
          v.optional(LoopcountSchema, 1),
          v.description(
            'The number of times the audio file should be played. If supplied, the value must be an integer between 1 and 100, or the special string `infinity` for an endless loop.',
          ),
          v.metadata({ examples: ['infinity'] }),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        overlay: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
          ),
          v.metadata({ examples: [true] }),
        ),
        stop: v.pipe(
          v.optional(v.string(), 'all'),
          v.description(
            'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
          ),
          v.metadata({ examples: ['current'] }),
        ),
        target_legs: v.pipe(
          v.optional(v.string(), 'self'),
          v.description(
            'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
          ),
          v.metadata({ examples: ['self'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsPlaybackStop: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        stop: v.pipe(
          v.optional(v.string(), 'all'),
          v.description(
            'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
          ),
          v.metadata({ examples: ['current'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordPause: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordResume: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStart: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        channels: v.pipe(
          v.picklist(['single', 'dual']),
          v.description(
            'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
          ),
          v.metadata({ examples: ['single'] }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        format: v.pipe(
          v.picklist(['wav', 'mp3']),
          v.description(
            'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
          ),
          v.metadata({ examples: ['mp3'] }),
        ),
        max_length: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
          ),
          v.metadata({ examples: [100] }),
        ),
        play_beep: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If enabled, a beep sound will be played at the start of a recording.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRecordStop: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsRefer: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        custom_headers: v.optional(
          v.pipe(
            v.array(CustomSipHeaderSchema),
            v.description('Custom headers to be added to the SIP INVITE.'),
            v.metadata({
              examples: [
                [
                  { name: 'head_1', value: 'val_1' },
                  { name: 'head_2', value: 'val_2' },
                ],
              ],
            }),
          ),
        ),
        sip_address: v.pipe(
          v.string(),
          v.description('The SIP URI to which the call will be referred to.'),
          v.metadata({ examples: ['sip:username@sip.non-telnyx-address.com'] }),
        ),
        sip_auth_password: v.optional(
          v.pipe(v.string(), v.description('SIP Authentication password used for SIP challenges.')),
        ),
        sip_auth_username: v.optional(
          v.pipe(v.string(), v.description('SIP Authentication username used for SIP challenges.')),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsReject: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        cause: v.pipe(
          v.picklist(['CALL_REJECTED', 'USER_BUSY']),
          v.description('Cause for call rejection.'),
          v.metadata({ examples: ['USER_BUSY'] }),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSendDtmf: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        digits: v.pipe(
          v.string(),
          v.description(
            'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
          ),
          v.metadata({ examples: ['1www2WABCDw9'] }),
        ),
        duration_millis: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            250,
          ),
          v.description(
            'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
          ),
          v.metadata({ examples: [500] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsSpeak: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        language: v.pipe(
          v.picklist([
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
          ]),
          v.description('The language you want spoken.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this on the call'] }),
        ),
        payload_type: v.pipe(
          v.optional(v.picklist(['text', 'ssml']), 'text'),
          v.description(
            'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
          ),
          v.metadata({ examples: ['ssml'] }),
        ),
        service_level: v.pipe(
          v.optional(v.picklist(['basic', 'premium']), 'premium'),
          v.description(
            'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
          ),
          v.metadata({ examples: ['premium'] }),
        ),
        stop: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
            ),
            v.metadata({ examples: ['current'] }),
          ),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak back the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStart: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        language: v.pipe(
          v.optional(v.picklist(['de', 'en', 'es', 'fr', 'it', 'pl']), 'en'),
          v.description('Language to use for speech recognition'),
          v.metadata({ examples: ['en'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTranscriptionStop: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsCallControlIdActionsTransfer: t.procedure
    .input(
      v.object({
        call_control_id: v.string(),
        answering_machine_detection: v.pipe(
          v.optional(
            v.picklist(['detect', 'detect_beep', 'detect_words', 'greeting_end', 'disabled']),
            'disabled',
          ),
          v.description(
            "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
          ),
        ),
        answering_machine_detection_config: v.optional(
          v.pipe(
            v.object({
              after_greeting_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  800,
                ),
                v.description(
                  'Silence duration threshold after a greeting message or voice for it be considered human.',
                ),
                v.metadata({ examples: [1000] }),
              ),
              between_words_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  50,
                ),
                v.description('Maximum threshold for silence between words.'),
                v.metadata({ examples: [100] }),
              ),
              greeting_duration_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
                ),
                v.metadata({ examples: [1500] }),
              ),
              greeting_silence_duration_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  1500,
                ),
                v.description(
                  'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
                ),
                v.metadata({ examples: [2000] }),
              ),
              greeting_total_analysis_time_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  5000,
                ),
                v.description(
                  'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
                ),
                v.metadata({ examples: [7500] }),
              ),
              initial_silence_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'If initial silence duration is greater than this value, consider it a machine.',
                ),
                v.metadata({ examples: [1800] }),
              ),
              maximum_number_of_words: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  5,
                ),
                v.description(
                  'If number of detected words is greater than this value, consder it a machine.',
                ),
                v.metadata({ examples: [3] }),
              ),
              maximum_word_length_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description(
                  'If a single word lasts longer than this threshold, consider it a machine.',
                ),
                v.metadata({ examples: [2000] }),
              ),
              silence_threshold: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  256,
                ),
                v.description('Minimum noise threshold for any analysis.'),
                v.metadata({ examples: [512] }),
              ),
              total_analysis_time_millis: v.pipe(
                v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  3500,
                ),
                v.description('Maximum timeout threshold for overall detection.'),
                v.metadata({ examples: [5000] }),
              ),
            }),
            v.description(
              "Optional configuration parameters to modify 'answering_machine_detection' performance.",
            ),
          ),
        ),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        command_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        custom_headers: v.optional(
          v.pipe(
            v.array(CustomSipHeaderSchema),
            v.description('Custom headers to be added to the SIP INVITE.'),
            v.metadata({
              examples: [
                [
                  { name: 'head_1', value: 'val_1' },
                  { name: 'head_2', value: 'val_2' },
                ],
              ],
            }),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
            ),
            v.metadata({ examples: ['+18005550101'] }),
          ),
        ),
        from_display_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
            ),
            v.metadata({ examples: ['Company Name'] }),
          ),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        sip_auth_password: v.optional(
          v.pipe(
            v.string(),
            v.description('SIP Authentication password used for SIP challenges.'),
            v.metadata({ examples: ['password'] }),
          ),
        ),
        sip_auth_username: v.optional(
          v.pipe(
            v.string(),
            v.description('SIP Authentication username used for SIP challenges.'),
            v.metadata({ examples: ['username'] }),
          ),
        ),
        target_leg_client_state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
            ),
            v.metadata({ examples: ['aGF2ZSBhIG5pY2UgZGF5ID1d'] }),
          ),
        ),
        time_limit_secs: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            14400,
          ),
          v.description(
            'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
          ),
          v.metadata({ examples: [600] }),
        ),
        timeout_secs: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            30,
          ),
          v.description(
            'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
          ),
          v.metadata({ examples: [60] }),
        ),
        to: v.pipe(
          v.string(),
          v.description('The DID or SIP URI to dial out and bridge to the given call.'),
          v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
            ),
            v.metadata({ examples: ['https://www.example.com/server-b/'] }),
          ),
        ),
        webhook_url_method: v.pipe(
          v.optional(v.picklist(['POST', 'GET']), 'POST'),
          v.description('HTTP request type used for `webhook_url`.'),
          v.metadata({ examples: ['GET'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CallControlCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
