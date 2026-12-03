import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CallControlCommandResultSchema,
  CallRequestSchema,
  CallSchema,
  CustomSipHeaderSchema,
  LoopcountSchema,
} from '../components'

export const postCalls = os
  .route({
    method: 'POST',
    path: '/calls',
    tags: ['Call Commands'],
    summary: 'Dial',
    description:
      'Dial a number or SIP URI from a given connection. A successful response will include a `call_leg_id` which can be used to correlate the command with subsequent webhooks.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
    successDescription: 'Successful response with details about a call status.',
  })
  .input(CallRequestSchema)
  .output(type({ 'data?': CallSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallsCallControlId = os
  .route({
    method: 'GET',
    path: '/calls/{call_control_id}',
    tags: ['Call Information'],
    summary: 'Retrieve a call status',
    description: 'Returns the status of a call (data is available 10 minutes after call ended).',
    successDescription: 'Successful response with details about a call status.',
  })
  .input(type({ call_control_id: type('string') }))
  .output(type({ 'data?': CallSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsAnswer = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/answer',
    tags: ['Call Commands'],
    summary: 'Answer call',
    description:
      'Answer an incoming call. You must issue this command before executing subsequent commands on an incoming call.\n\n**Expected Webhooks:**\n\n- `call.answered`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'billing_group_id?': type('string.uuid').describe(
        'Use this field to set the Billing Group ID for the call. Must be a valid and existing Billing Group ID.',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'webhook_url?': type('string').describe(
        'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
      ),
      'webhook_url_method?': type("'POST' | 'GET'").describe(
        'HTTP request type used for `webhook_url`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsBridge = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/bridge',
    tags: ['Call Commands'],
    summary: 'Bridge calls',
    description:
      'Bridge two call control calls.\n\n**Expected Webhooks:**\n\n- `call.bridged` for Leg A\n- `call.bridged` for Leg B\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'park_after_unbridge?': type('string').describe(
        'Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up or is transferred). If supplied with the value `self`, the current leg will be parked after unbridge. If not set, the default behavior is to hang up the leg.',
      ),
      'queue?': type('string').describe(
        "The name of the queue you want to bridge with, can't be used together with call_control_id parameter. Bridging with a queue means bridging with the first call in the queue. The call will always be removed from the queue regardless of whether bridging succeeds. Returns an error when the queue is empty.",
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsEnqueue = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/enqueue',
    tags: ['Call Commands'],
    summary: 'Enqueue call',
    description: 'Put the call in a queue.',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'max_size?': type('number.integer').describe(
        "The maximum number of calls allowed in the queue at a given time. Can't be modified for an existing queue.",
      ),
      'max_wait_time_secs?': type('number.integer').describe(
        'The number of seconds after which the call will be removed from the queue.',
      ),
      'queue_name?': type('string').describe(
        "The name of the queue the call should be put in. If a queue with a given name doesn't exist yet it will be created.",
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsForkStart = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/fork_start',
    tags: ['Call Commands'],
    summary: 'Forking start',
    description:
      'Call forking allows you to stream the media from a call to a specific target in realtime. \nThis stream can be used to enable realtime audio analysis to support a \nvariety of use cases, including fraud detection, or the creation of AI-generated audio responses. \nRequests must specify either the `target` attribute or the `rx` and `tx` attributes.\n\n**Expected Webhooks:**\n\n- `call.fork.started`\n- `call.fork.stopped`\n\n**Simple Telnyx RTP Encapsulation Protocol (STREP)**\n\n*Note: This header/encapsulation is not used when the `rx` and `tx`\nparameters have been specified; it only applies when media is forked\nusing the `target` attribute.*\n\nIf the destination for forked media is specified using the "target"\nattribute, the RTP will be encapsulated in an extra Telnyx protocol,\nwhich adds a 24 byte header to the RTP payload in each packet. The STREP\nheader includes the Call Control `call_leg_id` for stream\nidentification, along with bits that represent the direction (inbound or\noutbound) of the media. This 24-byte header sits between the UDP header\nand the RTP header.\n\nThe STREP header makes it possible to fork RTP for multiple calls (or\ntwo RTP streams for the same call) to the same IP:port, where the\nstreams can be demultiplexed by your application using the information\nin the header. Of course, it\'s still possible to ignore this header\ncompletely, for example, if sending forked media for different calls to\ndifferent ports or IP addresses. In this case, simply strip 24 bytes\n(or use the second byte to find the header length) from the received UDP\npayload to get the RTP (RTP header and payload).\n\n```\nSTREP Specification\n\n  0                   1                   2                   3\n  0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |1 1|Version|L|D|    HeaderLen  |  reserved (2 bytes)           |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |       reserved (4 bytes, for UDP ports or anything else)      |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n |               The call_leg_id                                 |\n |                   from Call Control                           |\n |                       (128 bits / 16 bytes)                   |\n |                           (this is binary data)               |\n +-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n\n 11\n   Static bits 11, always set to 11 to easily distinguish forked media\n   from RTP (10) and T.38 media (usually 00) and SIP (which begins\n   with a capital letter, so begins with bits 01). This is a magic number.\n\n Version\n   Four bits to indicate the version number of the protocol, starting at 0001.\n\n L\n   One bit to represent the leg of the call (A or B).\n   0 represents the A (first) leg of the call.\n   1 represents the B (second) leg of the call.\n\n D\n   One bit to represent the direction of this RTP stream.\n   0 represents media received by Telnyx.\n   1 represents media transmitted by Telnyx.\n\n HeaderLen (1 byte)\n   The length of the header in bytes.\n   Note that this value does not include the length of the payload. The total\n   size of the RTP can be calculated by subtracting the HeaderLen from the UDP\n   length (minus 8 for the UDP header).\n   In version 1, this value will always be 24.\n\n Reserved (6 bytes)\n   Reserved for future use and to make sure that the header is a multiple of 32 bits\n\n Call Leg ID\n   A 128-bit identifier for the call leg.\n   This is the call_leg_id from Call Control.\n```\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'rx?': type('string').describe(
        "The network target, <udp:ip_address:port>, where the call's incoming RTP media packets should be forwarded.",
      ),
      'stream_type?': type("'raw' | 'decrypted'").describe(
        'Optionally specify a media type to stream. If `decrpyted` selected, Telnyx will decrypt incoming SIP media before forking to the target. `rx` and `tx` are required fields if `decrypted` selected.',
      ),
      'target?': type('string').describe(
        "The network target, <udp:ip_address:port>, where the call's RTP media packets should be forwarded. Both incoming and outgoing media packets will be delivered to the specified target, and information about the stream will be included in the encapsulation protocol header, including the direction (0 = inbound; 1 = outbound), leg (0 = A-leg; 1 = B-leg), and call_leg_id.",
      ),
      'tx?': type('string').describe(
        "The network target, <udp:ip_address:port>, where the call's outgoing RTP media packets should be forwarded.",
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsForkStop = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/fork_stop',
    tags: ['Call Commands'],
    summary: 'Forking stop',
    description: 'Stop forking a call.\n\n**Expected Webhooks:**\n\n- `call.fork.stopped`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsGatherStop = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/gather_stop',
    tags: ['Call Commands'],
    summary: 'Gather stop',
    description: 'Stop current gather.\n\n**Expected Webhooks:**\n\n- `call.gather.ended`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsGatherUsingAudio = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/gather_using_audio',
    tags: ['Call Commands'],
    summary: 'Gather using audio',
    description:
      "Play an audio file on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_audio_url', which will be played back at the beginning of each prompt. Playback will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_audio` command.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'audio_url?': type('string').describe(
        'The URL of a file to be played back at the beginning of each prompt. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'inter_digit_timeout_millis?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of milliseconds to wait for input between digits.'),
      'invalid_audio_url?': type('string').describe(
        "The URL of a file to play when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The URL can point to either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be used together in one request.",
      ),
      'invalid_media_name?': type('string').describe(
        "The media_name of a file to be played back when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.",
      ),
      'maximum_digits?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
      ),
      'maximum_tries?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of times the file should be played if there is no input from the user on the call.',
      ),
      'media_name?': type('string').describe(
        'The media_name of a file to be played back at the beginning of each prompt. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      ),
      'minimum_digits?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The minimum number of digits to fetch. This parameter has a minimum value of 1.'),
      'terminating_digit?': type('string').describe(
        'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
      ),
      'timeout_millis?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The number of milliseconds to wait for a DTMF response after file playback ends before a replaying the sound file.',
      ),
      'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsGatherUsingSpeak = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/gather_using_speak',
    tags: ['Call Commands'],
    summary: 'Gather using speak',
    description:
      "Convert text to speech and play it on the call until the required DTMF signals are gathered to build interactive menus.\n\nYou can pass a list of valid digits along with an 'invalid_payload', which will be played back at the beginning of each prompt. Speech will be interrupted when a DTMF signal is received. The [Answer](/docs/api/v2/call-control/Call-Commands#CallControlAnswer) command must be issued before the `gather_using_speak` command.\n\n**Expected Webhooks:**\n\n- `call.dtmf.received` (you may receive many of these webhooks)\n- `call.gather.ended`\n",
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'inter_digit_timeout_millis?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The number of milliseconds to wait for input between digits.'),
      'invalid_payload?': type('string').describe(
        "The text or SSML to be converted into speech when digits don't match the `valid_digits` parameter or the number of digits is not between `min` and `max`. There is a 5,000 character limit.",
      ),
      language: type
        .enumerated(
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
        )
        .describe('The language you want spoken.'),
      'maximum_digits?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of digits to fetch. This parameter has a maximum value of 128.',
      ),
      'maximum_tries?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The maximum number of times that a file should be played back if there is no input from the user on the call.',
      ),
      'minimum_digits?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('The minimum number of digits to fetch. This parameter has a minimum value of 1.'),
      payload: type('string').describe(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      'payload_type?': type("'text' | 'ssml'").describe(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      'service_level?': type("'basic' | 'premium'").describe(
        'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
      ),
      'terminating_digit?': type('string').describe(
        'The digit used to terminate input if fewer than `maximum_digits` digits have been gathered.',
      ),
      'timeout_millis?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The number of milliseconds to wait for a DTMF response after speak ends before a replaying the sound file.',
      ),
      'valid_digits?': type('string').describe('A list of all digits accepted as valid.'),
      voice: type("'male' | 'female'").describe(
        'The gender of the voice used to speak back the text.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsHangup = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/hangup',
    tags: ['Call Commands'],
    summary: 'Hangup call',
    description:
      'Hang up the call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.recording.saved`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsLeaveQueue = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/leave_queue',
    tags: ['Call Commands'],
    summary: 'Remove call from a queue',
    description: 'Removes the call from a queue.',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsPlaybackStart = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/playback_start',
    tags: ['Call Commands'],
    summary: 'Play audio URL',
    description:
      'Play an audio file on the call. If multiple play audio commands are issued consecutively,\nthe audio files will be placed in a queue awaiting playback.\n\n*Notes:*\n\n- When `overlay` is enabled, `target_legs` is limited to `self`.\n- A customer cannot Play Audio with `overlay=true` unless there is a Play Audio with `overlay=false` actively playing.\n\n**Expected Webhooks:**\n\n- `call.playback.started`\n- `call.playback.ended`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'audio_url?': type('string').describe(
        'The URL of a file to be played back on the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'loop?': LoopcountSchema,
      'media_name?': type('string').describe(
        'The media_name of a file to be played back on the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      ),
      'overlay?': type('boolean').describe(
        'When enabled, audio will be mixed on top of any other audio that is actively being played back. Note that `overlay: true` will only work if there is another audio file already being played on the call.',
      ),
      'stop?': type('string').describe(
        'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
      ),
      'target_legs?': type('string').describe(
        'Specifies the leg or legs on which audio will be played. If supplied, the value must be either `self`, `opposite` or `both`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsPlaybackStop = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/playback_stop',
    tags: ['Call Commands'],
    summary: 'Stop audio playback',
    description:
      'Stop audio being played on the call.\n\n**Expected Webhooks:**\n\n- `call.playback.ended` or `call.speak.ended`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'stop?': type('string').describe(
        'Use `current` to stop only the current audio or `all` to stop all audios in the queue.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsRecordPause = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/record_pause',
    tags: ['Call Commands'],
    summary: 'Record pause',
    description:
      'Pause recording the call. Recording can be resumed via Resume recording command.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsRecordResume = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/record_resume',
    tags: ['Call Commands'],
    summary: 'Record resume',
    description:
      'Resume recording the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsRecordStart = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/record_start',
    tags: ['Call Commands'],
    summary: 'Recording start',
    description:
      'Start recording the call. Recording will stop on call hang-up, or can be initiated via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      channels: type("'single' | 'dual'").describe(
        'When `dual`, final audio file will be stereo recorded with the first leg on channel A, and the rest on channel B.',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      format: type("'wav' | 'mp3'").describe(
        'The audio file format used when storing the call recording. Can be either `mp3` or `wav`.',
      ),
      'max_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
      ),
      'play_beep?': type('boolean').describe(
        'If enabled, a beep sound will be played at the start of a recording.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsRecordStop = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/record_stop',
    tags: ['Call Commands'],
    summary: 'Recording stop',
    description: 'Stop recording the call.\n\n**Expected Webhooks:**\n\n- `call.recording.saved`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsRefer = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/refer',
    tags: ['Call Commands'],
    summary: 'SIP Refer a call',
    description:
      'Initiate a SIP Refer on a Call Control call. You can initiate a SIP Refer at any point in the duration of a call.\n\n**Expected Webhooks:**\n\n- `call.refer.started`\n- `call.refer.completed`\n- `call.refer.failed`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      ),
      'custom_headers?': type(CustomSipHeaderSchema)
        .array()
        .describe('Custom headers to be added to the SIP INVITE.'),
      sip_address: type('string').describe('The SIP URI to which the call will be referred to.'),
      'sip_auth_password?': type('string').describe(
        'SIP Authentication password used for SIP challenges.',
      ),
      'sip_auth_username?': type('string').describe(
        'SIP Authentication username used for SIP challenges.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsReject = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/reject',
    tags: ['Call Commands'],
    summary: 'Reject a call',
    description: 'Reject an incoming call.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      cause: type("'CALL_REJECTED' | 'USER_BUSY'").describe('Cause for call rejection.'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsSendDtmf = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/send_dtmf',
    tags: ['Call Commands'],
    summary: 'Send DTMF',
    description:
      'Sends DTMF tones from this leg. DTMF tones will be heard by the other end of the call.\n\n**Expected Webhooks:**\n\nThere are no webhooks associated with this command.\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      digits: type('string').describe(
        'DTMF digits to send. Valid digits are 0-9, A-D, *, and #. Pauses can be added using w (0.5s) and W (1s).',
      ),
      'duration_millis?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Specifies for how many milliseconds each digit will be played in the audio stream. Ranges from 100 to 500ms',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsSpeak = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/speak',
    tags: ['Call Commands'],
    summary: 'Speak text',
    description:
      'Convert text to speech and play it back on the call. If multiple speak text commands are issued consecutively, the audio files will be placed in a queue awaiting playback.\n\n**Expected Webhooks:**\n\n- `call.speak.started`\n- `call.speak.ended`\n',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      language: type
        .enumerated(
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
        )
        .describe('The language you want spoken.'),
      payload: type('string').describe(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      'payload_type?': type("'text' | 'ssml'").describe(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      'service_level?': type("'basic' | 'premium'").describe(
        'This parameter impacts speech quality, language options and payload types. When using `basic`, only the `en-US` language and payload type `text` are allowed.',
      ),
      'stop?': type('string').describe(
        'When specified, it stops the current audio being played.  Specify `current` to stop the current audio being played, and to play the next file in the queue. Specify `all` to stop the current audio file being played and to also clear all audio files from the queue.',
      ),
      voice: type("'male' | 'female'").describe(
        'The gender of the voice used to speak back the text.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsTranscriptionStart = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/transcription_start',
    tags: ['Call Commands'],
    summary: 'Transcription start',
    description:
      'Start real-time transcription. Transcription will stop on call hang-up, or can be initiated via the Transcription stop command.',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'language?': type("'de' | 'en' | 'es' | 'fr' | 'it' | 'pl'").describe(
        'Language to use for speech recognition',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsTranscriptionStop = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/transcription_stop',
    tags: ['Call Commands'],
    summary: 'Transcription stop',
    description: 'Stop real-time transcription.',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsCallControlIdActionsTransfer = os
  .route({
    method: 'POST',
    path: '/calls/{call_control_id}/actions/transfer',
    tags: ['Call Commands'],
    summary: 'Transfer call',
    description:
      'Transfer a call to a new destination. If the transfer is unsuccessful, a `call.hangup` webhook for the other call (Leg B) will be sent indicating that the transfer could not be completed. The original call will remain active and may be issued additional commands, potentially transfering the call to an alternate destination.\n\n**Expected Webhooks:**\n\n- `call.initiated`\n- `call.bridged` to Leg B\n- `call.answered` or `call.hangup`\n- `call.machine.detection.ended` if `answering_machine_detection` was requested\n- `call.machine.greeting.ended` if `answering_machine_detection` was set to `detect_beep`, `greeting_end` or `detect_words`',
    successDescription: 'Successful response upon making a call control command.',
  })
  .input(
    type({
      call_control_id: type('string'),
      'answering_machine_detection?': type(
        "'detect' | 'detect_beep' | 'detect_words' | 'greeting_end' | 'disabled'",
      ).describe(
        "Enables Answering Machine Detection. When a call is answered, Telnyx runs real-time detection to determine if it was picked up by a human or a machine and sends an `call.machine.detection.ended` webhook with the analysis result. If 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will receive another 'call.machine.greeting.ended' webhook when the answering machine greeting ends with a beep or silence. If `detect_beep` is used, you will only receive 'call.machine.greeting.ended' if a beep is detected.",
      ),
      'answering_machine_detection_config?': type({
        'after_greeting_silence_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Silence duration threshold after a greeting message or voice for it be considered human.',
        ),
        'between_words_silence_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum threshold for silence between words.'),
        'greeting_duration_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum threshold of a human greeting. If greeting longer than this value, considered machine.',
        ),
        'greeting_silence_duration_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'If machine already detected, maximum threshold for silence between words. If exceeded, the greeting is considered ended.',
        ),
        'greeting_total_analysis_time_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'If machine already detected, maximum timeout threshold to determine the end of the machine greeting.',
        ),
        'initial_silence_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'If initial silence duration is greater than this value, consider it a machine.',
        ),
        'maximum_number_of_words?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('If number of detected words is greater than this value, consder it a machine.'),
        'maximum_word_length_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('If a single word lasts longer than this threshold, consider it a machine.'),
        'silence_threshold?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Minimum noise threshold for any analysis.'),
        'total_analysis_time_millis?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Maximum timeout threshold for overall detection.'),
      }).describe(
        "Optional configuration parameters to modify 'answering_machine_detection' performance.",
      ),
      'audio_url?': type('string').describe(
        'The URL of a file to be played back when the transfer destination answers before bridging the call. The URL can point to either a WAV or MP3 file. media_name and audio_url cannot be used together in one request.',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
      'custom_headers?': type(CustomSipHeaderSchema)
        .array()
        .describe('Custom headers to be added to the SIP INVITE.'),
      'from?': type('string').describe(
        'The `from` number to be used as the caller id presented to the destination (`to` number). The number should be in +E164 format. This attribute will default to the `from` number of the original call if omitted.',
      ),
      'from_display_name?': type('string').describe(
        'The `from_display_name` string to be used as the caller id name (SIP From Display Name) presented to the destination (`to` number). The string should have a maximum of 128 characters, containing only letters, numbers, spaces, and -_~!.+ special characters. If ommited, the display name will be the same as the number in the `from` field.',
      ),
      'media_name?': type('string').describe(
        'The media_name of a file to be played back when the transfer destination answers before bridging the call. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      ),
      'sip_auth_password?': type('string').describe(
        'SIP Authentication password used for SIP challenges.',
      ),
      'sip_auth_username?': type('string').describe(
        'SIP Authentication username used for SIP challenges.',
      ),
      'target_leg_client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook for the new leg. It must be a valid Base-64 encoded string.',
      ),
      'time_limit_secs?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'Sets the maximum duration of a Call Control Leg in seconds. If the time limit is reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `time_limit` will be sent. For example, by setting a time limit of 120 seconds, a Call Leg will be automatically terminated two minutes after being answered. The default time limit is 14400 seconds or 4 hours and this is also the maximum allowed call length.',
      ),
      'timeout_secs?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe(
        'The number of seconds that Telnyx will wait for the call to be answered by the destination to which it is being transferred. If the timeout is reached before an answer is received, the call will hangup and a `call.hangup` webhook with a `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum value is 120 seconds.',
      ),
      to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
      'webhook_url?': type('string').describe(
        'Use this field to override the URL for which Telnyx will send subsequent webhooks to for this call.',
      ),
      'webhook_url_method?': type("'POST' | 'GET'").describe(
        'HTTP request type used for `webhook_url`.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
