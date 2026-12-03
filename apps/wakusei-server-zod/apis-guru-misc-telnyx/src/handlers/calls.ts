import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ data: CallSchema.exactOptional() }))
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
  .input(z.object({ call_control_id: z.string() }))
  .output(z.object({ data: CallSchema.exactOptional() }))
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
          description: 'The number of seconds after which the call will be removed from the queue.',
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
      loop: LoopcountSchema.exactOptional(),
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
            .meta({ description: 'Maximum threshold for silence between words.', examples: [100] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
