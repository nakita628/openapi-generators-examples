import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'filter[name]': v.optional(v.string()),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ConferenceSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferences: t.procedure
    .input(CreateConferenceRequestSchema)
    .output(v.partial(v.object({ data: ConferenceSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesConferenceIdParticipants: t.procedure
    .input(
      v.object({
        conference_id: v.string(),
        'filter[muted]': v.optional(v.boolean()),
        'filter[on_hold]': v.optional(v.boolean()),
        'filter[whispering]': v.optional(v.boolean()),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ParticipantSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConferencesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: ConferenceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsDialParticipant: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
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
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description(
            'The `from` number to be used as the caller id presented to the destination (`to` number).',
          ),
          v.metadata({ examples: ['+18005550101'] }),
        ),
        hold: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the participant should be put on hold immediately after joining the conference.',
          ),
          v.metadata({ examples: [true] }),
        ),
        hold_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        hold_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        mute: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the participant should be muted immediately after joining the conference.',
          ),
          v.metadata({ examples: [false] }),
        ),
        start_conference_on_enter: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the conference should be started after the participant joins the conference.',
          ),
          v.metadata({ examples: [true] }),
        ),
        supervisor_role: v.optional(
          v.pipe(
            v.picklist(['barge', 'monitor', 'none', 'whisper']),
            v.description(
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            ),
            v.metadata({ examples: ['whisper'] }),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description('The DID or SIP URI to dial out and bridge to the given call.'),
          v.metadata({ examples: ['+18005550100 or sip:username@sip.telnyx.com'] }),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsHold: t.procedure
    .input(
      v.object({
        id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
            ),
          ),
        ),
        media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsJoin: t.procedure
    .input(
      v.object({
        id: v.string(),
        beep_enabled: v.optional(
          v.pipe(
            v.picklist(['always', 'never', 'on_enter', 'on_exit']),
            v.description(
              'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
            ),
            v.metadata({ examples: ['on_exit'] }),
          ),
        ),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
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
              'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
            ),
            v.metadata({ examples: ['891510ac-f3e4-11e8-af5b-de00688a4901'] }),
          ),
        ),
        end_conference_on_exit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        hold: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        hold_audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        hold_media_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
        mute: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        soft_end_conference_on_exit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        start_conference_on_enter: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        supervisor_role: v.optional(
          v.pipe(
            v.picklist(['barge', 'monitor', 'none', 'whisper']),
            v.description(
              'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
            ),
            v.metadata({ examples: ['whisper'] }),
          ),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsLeave: t.procedure
    .input(
      v.object({
        id: v.string(),
        beep_enabled: v.optional(
          v.pipe(
            v.picklist(['always', 'never', 'on_enter', 'on_exit']),
            v.description(
              'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
            ),
            v.metadata({ examples: ['on_exit'] }),
          ),
        ),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({ examples: ['f91269aa-61d1-417f-97b3-10e020e8bc47'] }),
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
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsMute: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsPlay: t.procedure
    .input(
      v.object({
        id: v.string(),
        audio_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
            ),
            v.metadata({ examples: ['http://example.com/message.wav'] }),
          ),
        ),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
            ),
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
              'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
            ),
            v.metadata({ examples: ['my_media_uploaded_to_media_storage_api'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStart: t.procedure
    .input(
      v.object({
        id: v.string(),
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
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsRecordStop: t.procedure
    .input(
      v.object({
        id: v.string(),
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
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsSpeak: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
            ),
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
          v.description('The language used to speak the text.'),
          v.metadata({ examples: ['en-US'] }),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'The text or SSML to be converted into speech. There is a 5,000 character limit.',
          ),
          v.metadata({ examples: ['Say this to participants'] }),
        ),
        payload_type: v.pipe(
          v.optional(v.picklist(['text', 'ssml']), 'text'),
          v.description(
            'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
          ),
          v.metadata({ examples: ['ssml'] }),
        ),
        voice: v.pipe(
          v.picklist(['male', 'female']),
          v.description('The gender of the voice used to speak the text.'),
          v.metadata({ examples: ['female'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsStop: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnhold: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUnmute: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConferencesIdActionsUpdate: t.procedure
    .input(
      v.object({
        id: v.string(),
        call_control_id: v.pipe(
          v.string(),
          v.description('Unique identifier and token for controlling the call'),
          v.metadata({
            examples: [
              'v2:T02llQxIyaRkhfRKxgAP8nY511EhFLizdvdUKJiSw8d6A9BborherQczRrZvZakpWxBlpw48KyZQ==',
            ],
          }),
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
        supervisor_role: v.pipe(
          v.picklist(['barge', 'monitor', 'none', 'whisper']),
          v.description(
            'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
          ),
          v.metadata({ examples: ['whisper'] }),
        ),
        whisper_call_control_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
            ),
            v.metadata({
              examples: [
                [
                  'v2:Sg1xxxQ_U3ixxxyXT_VDNI3xxxazZdg6Vxxxs4-GNYxxxVaJPOhFMRQ',
                  'v2:qqpb0mmvd-ovhhBr0BUQQn0fld5jIboaaX3-De0DkqXHzbf8d75xkw',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
