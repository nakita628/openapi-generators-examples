import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConferenceCommandResultSchema,
  ConferenceSchema,
  CreateConferenceRequestSchema,
  LoopcountSchema,
  PaginationMetaSchema,
  ParticipantSchema,
} from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure
    .input(
      z.object({
        'filter[name]': z.string().exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ConferenceSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferences: t.procedure
    .input(CreateConferenceRequestSchema)
    .output(z.object({ data: ConferenceSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesConferenceIdParticipants: t.procedure
    .input(
      z.object({
        conference_id: z.string(),
        'filter[muted]': z.boolean().exactOptional(),
        'filter[on_hold]': z.boolean().exactOptional(),
        'filter[whispering]': z.boolean().exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ParticipantSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: ConferenceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsDialParticipant: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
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
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'The `from` number to be used as the caller id presented to the destination (`to` number).',
            examples: ['+18005550101'],
          }),
        hold: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the participant should be put on hold immediately after joining the conference.',
            examples: [true],
          })
          .exactOptional(),
        hold_audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        hold_media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        mute: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the participant should be muted immediately after joining the conference.',
            examples: [false],
          })
          .exactOptional(),
        start_conference_on_enter: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the conference should be started after the participant joins the conference.',
            examples: [true],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description: 'The DID or SIP URI to dial out and bridge to the given call.',
            examples: ['+18005550100 or sip:username@sip.telnyx.com'],
          }),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsHold: t.procedure
    .input(
      z.object({
        id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
          })
          .exactOptional(),
        media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsJoin: t.procedure
    .input(
      z.object({
        id: z.string(),
        beep_enabled: z
          .enum(['always', 'never', 'on_enter', 'on_exit'])
          .meta({
            description:
              'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
            examples: ['on_exit'],
          })
          .exactOptional(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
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
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        end_conference_on_exit: z
          .boolean()
          .meta({
            description:
              'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        hold: z
          .boolean()
          .meta({
            description:
              'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        hold_audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        hold_media_name: z
          .string()
          .meta({
            description:
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
        mute: z
          .boolean()
          .meta({
            description:
              'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        soft_end_conference_on_exit: z
          .boolean()
          .meta({
            description:
              'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        start_conference_on_enter: z
          .boolean()
          .meta({
            description:
              'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
            examples: [true],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          })
          .exactOptional(),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsLeave: t.procedure
    .input(
      z.object({
        id: z.string(),
        beep_enabled: z
          .enum(['always', 'never', 'on_enter', 'on_exit'])
          .meta({
            description:
              'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
            examples: ['on_exit'],
          })
          .exactOptional(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'],
          }),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsMute: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsPlay: t.procedure
    .input(
      z.object({
        id: z.string(),
        audio_url: z
          .string()
          .meta({
            description:
              'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
            examples: ['http://example.com/message.wav'],
          })
          .exactOptional(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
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
              'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            examples: ['my_media_uploaded_to_media_storage_api'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStart: t.procedure
    .input(
      z.object({
        id: z.string(),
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
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStop: t.procedure
    .input(
      z.object({
        id: z.string(),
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
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsSpeak: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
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
          .meta({ description: 'The language used to speak the text.', examples: ['en-US'] }),
        payload: z
          .string()
          .meta({
            description:
              'The text or SSML to be converted into speech. There is a 5,000 character limit.',
            examples: ['Say this to participants'],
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
        voice: z
          .enum(['male', 'female'])
          .meta({
            description: 'The gender of the voice used to speak the text.',
            examples: ['female'],
          }),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsStop: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnhold: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
          }),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnmute: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUpdate: t.procedure
    .input(
      z.object({
        id: z.string(),
        call_control_id: z
          .string()
          .meta({
            description: 'Unique identifier and token for controlling the call',
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
        command_id: z
          .string()
          .meta({
            description:
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'],
          })
          .exactOptional(),
        supervisor_role: z
          .enum(['barge', 'monitor', 'none', 'whisper'])
          .meta({
            description:
              'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            examples: ['whisper'],
          }),
        whisper_call_control_ids: z
          .array(z.string())
          .meta({
            description:
              'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            examples: [
              [
                'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ConferenceCommandResultSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
