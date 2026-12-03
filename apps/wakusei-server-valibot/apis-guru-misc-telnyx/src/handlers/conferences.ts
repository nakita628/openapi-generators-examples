import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConferenceCommandResultSchema,
  ConferenceSchema,
  CreateConferenceRequestSchema,
  LoopcountSchema,
  PaginationMetaSchema,
  ParticipantSchema,
} from '../components'

export const getConferences = os
  .route({
    method: 'GET',
    path: '/conferences',
    tags: ['Conference Commands'],
    summary: 'List conferences',
    description:
      'Lists conferences. Conferences are created on demand, and will expire after all participants have left the conference or after 4 hours regardless of the number of active participants. Conferences are listed in descending order by `expires_at`.',
    successDescription: 'Successful response with a list of conferences.',
  })
  .input(
    v.object({
      'filter[name]': v.optional(v.string()),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ConferenceSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferences = os
  .route({
    method: 'POST',
    path: '/conferences',
    tags: ['Conference Commands'],
    summary: 'Create conference',
    description:
      'Create a conference from an existing call leg using a `call_control_id` and a conference name. Upon creating the conference, the call will be automatically bridged to the conference. Conferences will expire after all participants have left the conference or after 4 hours regardless of the number of active participants.\n\n**Expected Webhooks:**\n\n- `conference.created`\n- `conference.participant.joined`\n- `conference.participant.left`\n- `conference.ended`\n- `conference.recording.saved`\n- `conference.floor.changed`\n',
    successDescription: 'Successful response with details about a conference.',
  })
  .input(CreateConferenceRequestSchema)
  .output(v.partial(v.object({ data: ConferenceSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConferencesConferenceIdParticipants = os
  .route({
    method: 'GET',
    path: '/conferences/{conference_id}/participants',
    tags: ['Conference Commands'],
    summary: 'List conference participants',
    description: 'Lists conference participants',
    successDescription: 'Successful response with a list of conference participants.',
  })
  .input(
    v.object({
      conference_id: v.string(),
      'filter[muted]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'filter[on_hold]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'filter[whispering]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ParticipantSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConferencesId = os
  .route({
    method: 'GET',
    path: '/conferences/{id}',
    tags: ['Conference Commands'],
    summary: 'Retrieve a conference',
    description: 'Retrieve an existing conference',
    successDescription: 'Successful response with details about a conference.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: ConferenceSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsDialParticipant = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/dial_participant',
    tags: ['Conference Commands'],
    summary: 'Dial a new participant into a conference',
    description:
      'Dials a phone number and, when the call is answered, automatically joins them into the specified conference.\n\n**Expected Webhooks:**\n\n- `call.hangup`\n- `call.answered`\n- `conference.participant.joined`\n- `conference.participant.left`\n',
    successDescription: 'Successful response upon making a conference command.',
  })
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
      hold: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the participant should be put on hold immediately after joining the conference.',
          ),
          v.metadata({ examples: [true] }),
        ),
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
      mute: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the participant should be muted immediately after joining the conference.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      start_conference_on_enter: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the conference should be started after the participant joins the conference.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsHold = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/hold',
    tags: ['Conference Commands'],
    summary: 'Hold conference participants',
    description: 'Hold a list of participants in a conference call',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsJoin = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/join',
    tags: ['Conference Commands'],
    summary: 'Join a conference',
    description:
      'Join an existing call leg to a conference. Issue the Join Conference command with the conference ID in the path and the `call_control_id` of the leg you wish to join to the conference as an attribute.\n\n**Expected Webhooks:**\n\n- `conference.participant.joined`\n- `conference.participant.left`\n',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsLeave = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/leave',
    tags: ['Conference Commands'],
    summary: 'Leave a conference',
    description:
      'Removes a call leg from a conference and moves it back to parked state. **Expected Webhooks:**\n\n- `conference.participant.left`\n',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsMute = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/mute',
    tags: ['Conference Commands'],
    summary: 'Mute conference participants',
    description: 'Mute a list of participants in a conference call',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsPlay = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/play',
    tags: ['Conference Commands'],
    summary: 'Play audio to conference participants',
    description: 'Play audio to all or some participants on a conference call.',
    successDescription: 'Successful response upon making a conference command.',
  })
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
      loop: v.optional(LoopcountSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsRecordStart = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/record_start',
    tags: ['Conference Commands'],
    summary: 'Conference recording start',
    description:
      'Start recording the conference. Recording will stop on conference end, or via the Stop Recording command.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`',
    successDescription: 'Successful response upon making a conference command.',
  })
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
      max_length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description(
            'Defines the maximum length for the recording in seconds. Minimum value is 0. Maximum value is 14400. Default is 0 (infinite)',
          ),
          v.metadata({ examples: [100] }),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsRecordStop = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/record_stop',
    tags: ['Conference Commands'],
    summary: 'Conference recording stop',
    description:
      'Stop recording the conference.\n\n**Expected Webhooks:**\n\n- `conference.recording.saved`\n',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsSpeak = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/speak',
    tags: ['Conference Commands'],
    summary: 'Speak text to conference participants',
    description: 'Convert text to speech and play it to all or some participants.',
    successDescription: 'Successful response upon making a conference command.',
  })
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
      payload_type: v.optional(
        v.pipe(
          v.optional(v.picklist(['text', 'ssml']), 'text'),
          v.description(
            'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
          ),
          v.metadata({ examples: ['ssml'] }),
        ),
      ),
      voice: v.pipe(
        v.picklist(['male', 'female']),
        v.description('The gender of the voice used to speak the text.'),
        v.metadata({ examples: ['female'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ConferenceCommandResultSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsStop = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/stop',
    tags: ['Conference Commands'],
    summary: 'Stop audio being played on the conference',
    description: 'Stop audio being played to all or some participants on a conference call.',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsUnhold = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/unhold',
    tags: ['Conference Commands'],
    summary: 'Unhold conference participants',
    description: 'Unhold a list of participants in a conference call',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsUnmute = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/unmute',
    tags: ['Conference Commands'],
    summary: 'Unmute conference participants',
    description: 'Unmute a list of participants in a conference call',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConferencesIdActionsUpdate = os
  .route({
    method: 'POST',
    path: '/conferences/{id}/actions/update',
    tags: ['Conference Commands'],
    summary: 'Update conference participant',
    description: 'Update conference participant supervisor_role',
    successDescription: 'Successful response upon making a conference command.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
