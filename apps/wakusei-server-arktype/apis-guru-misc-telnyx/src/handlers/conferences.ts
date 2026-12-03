import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[name]?': type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(ConferenceSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': ConferenceSchema }))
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
    type({
      conference_id: type('string'),
      'filter[muted]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[on_hold]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter[whispering]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(ParticipantSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': ConferenceSchema }))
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
    type({
      id: type('string'),
      call_control_id: type('string').describe(
        'Unique identifier and token for controlling the call',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      ),
      from: type('string').describe(
        'The `from` number to be used as the caller id presented to the destination (`to` number).',
      ),
      'hold?': type('boolean').describe(
        'Whether the participant should be put on hold immediately after joining the conference.',
      ),
      'hold_audio_url?': type('string').describe(
        'The URL of a file to be played to the participant when they are put on hold after joining the conference. If media_name is also supplied, this is currently ignored. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      ),
      'hold_media_name?': type('string').describe(
        'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      ),
      'mute?': type('boolean').describe(
        'Whether the participant should be muted immediately after joining the conference.',
      ),
      'start_conference_on_enter?': type('boolean').describe(
        'Whether the conference should be started after the participant joins the conference.',
      ),
      'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
        'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
      ),
      to: type('string').describe('The DID or SIP URI to dial out and bridge to the given call.'),
      'whisper_call_control_ids?': type('string[]').describe(
        'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'audio_url?': type('string').describe(
        'The URL of a file to be played to the participants when they are put on hold. media_name and audio_url cannot be used together in one request.',
      ),
      'call_control_ids?': type('string[]').describe(
        'List of unique identifiers and tokens for controlling the call. When empty all participants will be placed on hold.',
      ),
      'media_name?': type('string').describe(
        'The media_name of a file to be played to the participants when they are put on hold. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
        'Whether a beep sound should be played when the participant joins and/or leaves the conference. Can be used to override the conference-level setting.',
      ),
      call_control_id: type('string').describe(
        'Unique identifier and token for controlling the call',
      ),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      ),
      'end_conference_on_exit?': type('boolean').describe(
        'Whether the conference should end and all remaining participants be hung up after the participant leaves the conference. Defaults to "false".',
      ),
      'hold?': type('boolean').describe(
        'Whether the participant should be put on hold immediately after joining the conference. Defaults to "false".',
      ),
      'hold_audio_url?': type('string').describe(
        'The URL of a file to be played to the participant when they are put on hold after joining the conference. hold_media_name and hold_audio_url cannot be used together in one request. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      ),
      'hold_media_name?': type('string').describe(
        'The media_name of a file to be played to the participant when they are put on hold after joining the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file. Takes effect only when "start_conference_on_create" is set to "false". This property takes effect only if "hold" is set to "true".',
      ),
      'mute?': type('boolean').describe(
        'Whether the participant should be muted immediately after joining the conference. Defaults to "false".',
      ),
      'soft_end_conference_on_exit?': type('boolean').describe(
        'Whether the conference should end after the participant leaves the conference. NOTE this doesn\'t hang up the other participants. Defaults to "false".',
      ),
      'start_conference_on_enter?': type('boolean').describe(
        'Whether the conference should be started after the participant joins the conference. Defaults to "false".',
      ),
      'supervisor_role?': type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
        'Sets the joining participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
      ),
      'whisper_call_control_ids?': type('string[]').describe(
        'Array of unique call_control_ids the joining supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'beep_enabled?': type("'always' | 'never' | 'on_enter' | 'on_exit'").describe(
        'Whether a beep sound should be played when the participant leaves the conference. Can be used to override the conference-level setting.',
      ),
      call_control_id: type('string').describe(
        'Unique identifier and token for controlling the call',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'call_control_ids?': type('string[]').describe(
        'Array of unique identifiers and tokens for controlling the call. When empty all participants will be muted.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'audio_url?': type('string').describe(
        'The URL of a file to be played back in the conference. media_name and audio_url cannot be used together in one request.',
      ),
      'call_control_ids?': type('string[]').describe(
        'List of call control ids identifying participants the audio file should be played to. If not given, the audio file will be played to the entire conference.',
      ),
      'loop?': LoopcountSchema,
      'media_name?': type('string').describe(
        'The media_name of a file to be played back in the conference. The media_name must point to a file previously uploaded to api.telnyx.com/v2/media by the same user/organization. The file must either be a WAV or MP3 file.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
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
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'client_state?': type('string').describe(
        'Use this field to add state to every subsequent webhook. It must be a valid Base-64 encoded string.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid duplicate commands. Telnyx will ignore commands with the same `command_id`.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'call_control_ids?': type('string[]').describe(
        'Call Control IDs of participants who will hear the spoken text. When empty all participants will hear the spoken text.',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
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
        .describe('The language used to speak the text.'),
      payload: type('string').describe(
        'The text or SSML to be converted into speech. There is a 5,000 character limit.',
      ),
      'payload_type?': type("'text' | 'ssml'").describe(
        'The type of the provided payload. The payload can either be plain text, or Speech Synthesis Markup Language (SSML).',
      ),
      voice: type("'male' | 'female'").describe('The gender of the voice used to speak the text.'),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'call_control_ids?': type('string[]').describe(
        'List of call control ids identifying participants the audio file should stop be played to. If not given, the audio will be stoped to the entire conference.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      call_control_ids: type('string[]').describe(
        'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unheld.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      'call_control_ids?': type('string[]').describe(
        'List of unique identifiers and tokens for controlling the call. Enter each call control ID to be unmuted. When empty all participants will be unmuted.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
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
    type({
      id: type('string'),
      call_control_id: type('string').describe(
        'Unique identifier and token for controlling the call',
      ),
      'command_id?': type('string').describe(
        'Use this field to avoid execution of duplicate commands. Telnyx will ignore subsequent commands with the same `command_id` as one that has already been executed.',
      ),
      supervisor_role: type("'barge' | 'monitor' | 'none' | 'whisper'").describe(
        'Sets the participant as a supervisor for the conference. A conference can have multiple supervisors. "barge" means the supervisor enters the conference as a normal participant. This is the same as "none". "monitor" means the supervisor is muted but can hear all participants. "whisper" means that only the specified "whisper_call_control_ids" can hear the supervisor. Defaults to "none".',
      ),
      'whisper_call_control_ids?': type('string[]').describe(
        'Array of unique call_control_ids the supervisor can whisper to. If none provided, the supervisor will join the conference as a monitoring participant only.',
      ),
    }),
  )
  .output(type({ 'data?': ConferenceCommandResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
