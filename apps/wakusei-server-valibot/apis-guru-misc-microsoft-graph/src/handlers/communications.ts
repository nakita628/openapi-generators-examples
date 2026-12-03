import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphCallRecordsCallRecordSchema,
  MicrosoftGraphCallSchema,
  MicrosoftGraphChatInfoSchema,
  MicrosoftGraphCloudCommunicationsSchema,
  MicrosoftGraphIncomingCallOptionsSchema,
  MicrosoftGraphInvitationParticipantInfoSchema,
  MicrosoftGraphMediaConfigSchema,
  MicrosoftGraphMeetingParticipantsSchema,
  MicrosoftGraphModalitySchema,
  MicrosoftGraphOnlineMeetingSchema,
  MicrosoftGraphParticipantInfoSchema,
  MicrosoftGraphPresenceSchema,
  MicrosoftGraphPromptSchema,
  MicrosoftGraphRecordingStatusSchema,
  MicrosoftGraphRejectReasonSchema,
  MicrosoftGraphScreenSharingRoleSchema,
  MicrosoftGraphTeleconferenceDeviceQualitySchema,
} from '../components'

export const getCommunications = os
  .route({
    method: 'GET',
    path: '/communications',
    tags: ['communications.cloudCommunications'],
    summary: 'Get communications',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'calls', 'callRecords', 'onlineMeetings', 'presences'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'calls', 'callRecords', 'onlineMeetings', 'presences'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunications = os
  .route({
    method: 'PATCH',
    path: '/communications',
    tags: ['communications.cloudCommunications'],
    summary: 'Update communications',
  })
  .input(MicrosoftGraphCloudCommunicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecords = os
  .route({
    method: 'GET',
    path: '/communications/callRecords',
    tags: ['communications.callRecord'],
    summary: 'Get callRecords from communications',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'endDateTime',
              'endDateTime desc',
              'joinWebUrl',
              'joinWebUrl desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'modalities',
              'modalities desc',
              'organizer',
              'organizer desc',
              'participants',
              'participants desc',
              'startDateTime',
              'startDateTime desc',
              'type',
              'type desc',
              'version',
              'version desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'endDateTime',
              'joinWebUrl',
              'lastModifiedDateTime',
              'modalities',
              'organizer',
              'participants',
              'startDateTime',
              'type',
              'version',
              'sessions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sessions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallRecords = os
  .route({
    method: 'POST',
    path: '/communications/callRecords',
    tags: ['communications.callRecord'],
    summary: 'Create new navigation property to callRecords for communications',
    successStatus: 201,
  })
  .input(MicrosoftGraphCallRecordsCallRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCount = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetDirectRoutingCallsFromDateTimeFromDateTimeToDateTimeToDateTime =
  os
    .route({
      method: 'GET',
      path: '/communications/callRecords/microsoft.graph.callRecords.getDirectRoutingCalls(fromDateTime={fromDateTime},toDateTime={toDateTime})',
      tags: ['communications.Functions'],
      summary: 'Invoke function getDirectRoutingCalls',
    })
    .input(
      v.object({
        fromDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        toDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsMicrosoftGraphCallRecordsGetPstnCallsFromDateTimeFromDateTimeToDateTimeToDateTime =
  os
    .route({
      method: 'GET',
      path: '/communications/callRecords/microsoft.graph.callRecords.getPstnCalls(fromDateTime={fromDateTime},toDateTime={toDateTime})',
      tags: ['communications.Functions'],
      summary: 'Invoke function getPstnCalls',
    })
    .input(
      v.object({
        fromDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        toDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordId = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}',
    tags: ['communications.callRecord'],
    summary: 'Get callRecords from communications',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'endDateTime',
              'joinWebUrl',
              'lastModifiedDateTime',
              'modalities',
              'organizer',
              'participants',
              'startDateTime',
              'type',
              'version',
              'sessions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'sessions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallRecordsCallRecordId = os
  .route({
    method: 'DELETE',
    path: '/communications/callRecords/{callRecord-id}',
    tags: ['communications.callRecord'],
    summary: 'Delete navigation property callRecords for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'callRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallRecordsCallRecordId = os
  .route({
    method: 'PATCH',
    path: '/communications/callRecords/{callRecord-id}',
    tags: ['communications.callRecord'],
    summary: 'Update the navigation property callRecords in communications',
  })
  .input(v.object({ 'callRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessions = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions',
    tags: ['communications.callRecord'],
    summary: 'List callRecord sessions',
    description: 'Retrieve the list of sessions associated with a callRecord object.',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'callee',
              'callee desc',
              'caller',
              'caller desc',
              'endDateTime',
              'endDateTime desc',
              'failureInfo',
              'failureInfo desc',
              'modalities',
              'modalities desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'modalities',
              'startDateTime',
              'segments',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'segments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallRecordsCallRecordIdSessions = os
  .route({
    method: 'POST',
    path: '/communications/callRecords/{callRecord-id}/sessions',
    tags: ['communications.callRecord'],
    summary: 'Create new navigation property to sessions for communications',
    successStatus: 201,
  })
  .input(v.object({ 'callRecord-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessionsCount = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}',
    tags: ['communications.callRecord'],
    summary: 'Get sessions from communications',
    description:
      'List of sessions involved in the call. Peer-to-peer calls typically only have one session, whereas group calls typically have at least one session per participant. Read-only. Nullable.',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      'session-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'modalities',
              'startDateTime',
              'segments',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'segments'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallRecordsCallRecordIdSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}',
    tags: ['communications.callRecord'],
    summary: 'Delete navigation property sessions for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'callRecord-id': v.string(), 'session-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallRecordsCallRecordIdSessionsSessionId = os
  .route({
    method: 'PATCH',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}',
    tags: ['communications.callRecord'],
    summary: 'Update the navigation property sessions in communications',
  })
  .input(v.object({ 'callRecord-id': v.string(), 'session-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments',
    tags: ['communications.callRecord'],
    summary: 'Get segments from communications',
    description: 'The list of segments involved in the session. Read-only. Nullable.',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      'session-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'callee',
              'callee desc',
              'caller',
              'caller desc',
              'endDateTime',
              'endDateTime desc',
              'failureInfo',
              'failureInfo desc',
              'media',
              'media desc',
              'startDateTime',
              'startDateTime desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'media',
              'startDateTime',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegments = os
  .route({
    method: 'POST',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments',
    tags: ['communications.callRecord'],
    summary: 'Create new navigation property to segments for communications',
    successStatus: 201,
  })
  .input(v.object({ 'callRecord-id': v.string(), 'session-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsCount = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      'session-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments/{segment-id}',
    tags: ['communications.callRecord'],
    summary: 'Get segments from communications',
    description: 'The list of segments involved in the session. Read-only. Nullable.',
  })
  .input(
    v.object({
      'callRecord-id': v.string(),
      'session-id': v.string(),
      'segment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callee',
              'caller',
              'endDateTime',
              'failureInfo',
              'media',
              'startDateTime',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId = os
  .route({
    method: 'DELETE',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments/{segment-id}',
    tags: ['communications.callRecord'],
    summary: 'Delete navigation property segments for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ 'callRecord-id': v.string(), 'session-id': v.string(), 'segment-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallRecordsCallRecordIdSessionsSessionIdSegmentsSegmentId = os
  .route({
    method: 'PATCH',
    path: '/communications/callRecords/{callRecord-id}/sessions/{session-id}/segments/{segment-id}',
    tags: ['communications.callRecord'],
    summary: 'Update the navigation property segments in communications',
  })
  .input(
    v.object({ 'callRecord-id': v.string(), 'session-id': v.string(), 'segment-id': v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCalls = os
  .route({
    method: 'GET',
    path: '/communications/calls',
    tags: ['communications.call'],
    summary: 'Get calls from communications',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'callbackUri',
              'callbackUri desc',
              'callChainId',
              'callChainId desc',
              'callOptions',
              'callOptions desc',
              'callRoutes',
              'callRoutes desc',
              'chatInfo',
              'chatInfo desc',
              'direction',
              'direction desc',
              'incomingContext',
              'incomingContext desc',
              'mediaConfig',
              'mediaConfig desc',
              'mediaState',
              'mediaState desc',
              'meetingInfo',
              'meetingInfo desc',
              'myParticipantId',
              'myParticipantId desc',
              'requestedModalities',
              'requestedModalities desc',
              'resultInfo',
              'resultInfo desc',
              'source',
              'source desc',
              'state',
              'state desc',
              'subject',
              'subject desc',
              'targets',
              'targets desc',
              'tenantId',
              'tenantId desc',
              'toneInfo',
              'toneInfo desc',
              'transcription',
              'transcription desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callbackUri',
              'callChainId',
              'callOptions',
              'callRoutes',
              'chatInfo',
              'direction',
              'incomingContext',
              'mediaConfig',
              'mediaState',
              'meetingInfo',
              'myParticipantId',
              'requestedModalities',
              'resultInfo',
              'source',
              'state',
              'subject',
              'targets',
              'tenantId',
              'toneInfo',
              'transcription',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCalls = os
  .route({
    method: 'POST',
    path: '/communications/calls',
    tags: ['communications.call'],
    summary: 'Create call',
    description:
      'Create call enables your bot to create a new outgoing peer-to-peer or group call, or join an existing meeting. You will need to register the calling bot and go through the list of permissions needed as mentioned below.',
    successStatus: 201,
  })
  .input(MicrosoftGraphCallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCount = os
  .route({
    method: 'GET',
    path: '/communications/calls/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsMicrosoftGraphLogTeleconferenceDeviceQuality = os
  .route({
    method: 'POST',
    path: '/communications/calls/microsoft.graph.logTeleconferenceDeviceQuality',
    tags: ['communications.Actions'],
    summary: 'Invoke action logTeleconferenceDeviceQuality',
    description:
      'Log video teleconferencing device quality data. The Cloud Video Interop (CVI) bot represents video teleconferencing (VTC) devices and acts as a back-to-back agent for a VTC device in a conference call. Because a CVI bot is in the middle of the VTC and Microsoft Teams infrastructure as a VTC proxy, it has two media legs. One media leg is between the CVI bot and Teams infrastructure, such as Teams conference server or a Teams client. The other media leg is between the CVI bot and the VTC device.  The third-party partners own the VTC media leg and the Teams infrastructure cannot access the quality data of the third-party call leg.  This method is only for the CVI partners to provide their media quality data.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.partial(v.object({ quality: MicrosoftGraphTeleconferenceDeviceQualitySchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallId = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}',
    tags: ['communications.call'],
    summary: 'Get calls from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'callbackUri',
              'callChainId',
              'callOptions',
              'callRoutes',
              'chatInfo',
              'direction',
              'incomingContext',
              'mediaConfig',
              'mediaState',
              'meetingInfo',
              'myParticipantId',
              'requestedModalities',
              'resultInfo',
              'source',
              'state',
              'subject',
              'targets',
              'tenantId',
              'toneInfo',
              'transcription',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'audioRoutingGroups',
              'contentSharingSessions',
              'operations',
              'participants',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallsCallId = os
  .route({
    method: 'DELETE',
    path: '/communications/calls/{call-id}',
    tags: ['communications.call'],
    summary: 'Delete navigation property calls for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallsCallId = os
  .route({
    method: 'PATCH',
    path: '/communications/calls/{call-id}',
    tags: ['communications.call'],
    summary: 'Update the navigation property calls in communications',
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdAudioRoutingGroups = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/audioRoutingGroups',
    tags: ['communications.call'],
    summary: 'Get audioRoutingGroups from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'receivers',
              'receivers desc',
              'routingMode',
              'routingMode desc',
              'sources',
              'sources desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'receivers', 'routingMode', 'sources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdAudioRoutingGroups = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/audioRoutingGroups',
    tags: ['communications.call'],
    summary: 'Create new navigation property to audioRoutingGroups for communications',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdAudioRoutingGroupsCount = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/audioRoutingGroups/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/audioRoutingGroups/{audioRoutingGroup-id}',
    tags: ['communications.call'],
    summary: 'Get audioRoutingGroups from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      'audioRoutingGroup-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'receivers', 'routingMode', 'sources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId = os
  .route({
    method: 'DELETE',
    path: '/communications/calls/{call-id}/audioRoutingGroups/{audioRoutingGroup-id}',
    tags: ['communications.call'],
    summary: 'Delete navigation property audioRoutingGroups for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string(), 'audioRoutingGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallsCallIdAudioRoutingGroupsAudioRoutingGroupId = os
  .route({
    method: 'PATCH',
    path: '/communications/calls/{call-id}/audioRoutingGroups/{audioRoutingGroup-id}',
    tags: ['communications.call'],
    summary: 'Update the navigation property audioRoutingGroups in communications',
  })
  .input(v.object({ 'call-id': v.string(), 'audioRoutingGroup-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdContentSharingSessions = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/contentSharingSessions',
    tags: ['communications.call'],
    summary: 'List contentSharingSessions',
    description: 'Retrieve a list of contentSharingSession objects in a call.',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdContentSharingSessions = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/contentSharingSessions',
    tags: ['communications.call'],
    summary: 'Create new navigation property to contentSharingSessions for communications',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdContentSharingSessionsCount = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/contentSharingSessions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/contentSharingSessions/{contentSharingSession-id}',
    tags: ['communications.call'],
    summary: 'Get contentSharingSessions from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      'contentSharingSession-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId = os
  .route({
    method: 'DELETE',
    path: '/communications/calls/{call-id}/contentSharingSessions/{contentSharingSession-id}',
    tags: ['communications.call'],
    summary: 'Delete navigation property contentSharingSessions for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string(), 'contentSharingSession-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallsCallIdContentSharingSessionsContentSharingSessionId = os
  .route({
    method: 'PATCH',
    path: '/communications/calls/{call-id}/contentSharingSessions/{contentSharingSession-id}',
    tags: ['communications.call'],
    summary: 'Update the navigation property contentSharingSessions in communications',
  })
  .input(v.object({ 'call-id': v.string(), 'contentSharingSession-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphAddLargeGalleryView = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.addLargeGalleryView',
    tags: ['communications.Actions'],
    summary: 'Invoke action addLargeGalleryView',
    description:
      'Add the large gallery view to a call.  For details about how to identify a large gallery view participant in a roster so that you can retrieve the relevant data to subscribe to the video feed, see Identify large gallery view participants in a roster.',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphAnswer = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.answer',
    tags: ['communications.Actions'],
    summary: 'Invoke action answer',
    description:
      'Enable a bot to answer an incoming call. The incoming call request can be an invite from a participant in a group call or a peer-to-peer call. If an invite to a group call is received, the notification will contain the chatInfo and meetingInfo parameters. The bot is expected to answer, reject, or redirect the call before the call times out. The current timeout value is 15 seconds for regular scenarios, and 5 seconds for policy-based recording scenarios.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'call-id': v.string(),
      acceptedModalities: v.optional(
        v.array(v.union([MicrosoftGraphModalitySchema, v.nullable(v.object({}))])),
      ),
      callOptions: v.optional(
        v.union([MicrosoftGraphIncomingCallOptionsSchema, v.nullable(v.object({}))]),
      ),
      callbackUri: v.optional(v.string()),
      mediaConfig: v.optional(MicrosoftGraphMediaConfigSchema),
      participantCapacity: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphCancelMediaProcessing = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.cancelMediaProcessing',
    tags: ['communications.Actions'],
    summary: 'Invoke action cancelMediaProcessing',
    description:
      'Cancels processing for any in-progress media operations. Media operations refer to the IVR operations playPrompt and recordResponse, which are by default queued to process in order. The **cancelMediaProcessing** method cancels any operation that is in-process as well as operations that are queued. For example, this method can be used to clean up the IVR operation queue for a new media operation. However, it will not cancel a **subscribeToTone** operation because it operates independent of any operation queue.',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphChangeScreenSharingRole = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.changeScreenSharingRole',
    tags: ['communications.Actions'],
    summary: 'Invoke action changeScreenSharingRole',
    description:
      'Allow applications to share screen content with the participants of a group call.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({ 'call-id': v.string(), role: v.optional(MicrosoftGraphScreenSharingRoleSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphKeepAlive = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.keepAlive',
    tags: ['communications.Actions'],
    summary: 'Invoke action keepAlive',
    description:
      'Make a request to this API every 15 to 45 minutes to ensure that an ongoing call remains active. A call that does not receive this request within 45 minutes is considered inactive and will subsequently end. At least one successful request must be made within 45 minutes of the previous request, or the start of the call. We recommend that you send a request in shorter time intervals (every 15 minutes). Make sure that these requests are successful to prevent the call from timing out and ending. Attempting to send a request to a call that has already ended will result in a `404 Not-Found` error. The resources related to the call should be cleaned up on the application side.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphMute = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.mute',
    tags: ['communications.Actions'],
    summary: 'Invoke action mute',
    description:
      'Allows the application to mute itself. This is a server mute, meaning that the server will drop all audio packets for this participant, even if the participant continues to stream audio. For more details about how to handle mute operations, see muteParticipantOperation',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphPlayPrompt = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.playPrompt',
    tags: ['communications.Actions'],
    summary: 'Invoke action playPrompt',
    description:
      'Play a prompt in the call. For more information about how to handle operations, see commsOperation',
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
      prompts: v.optional(v.array(MicrosoftGraphPromptSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphRecordResponse = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.recordResponse',
    tags: ['communications.Actions'],
    summary: 'Invoke action recordResponse',
    description:
      "Records a short audio response from the caller.\nA bot can utilize this to capture a voice response from a caller after they are prompted for a response. For further information on how to handle operations, please review commsOperation This action is not intended to record the entire call. The maximum length of recording is 2 minutes. The recording is not saved permanently by the Cloud Communications Platform and is discarded shortly after the call ends. The bot must download the recording promptly after the recording operation finishes by using the recordingLocation value that's given in the completed notification.",
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      bargeInAllowed: v.optional(v.optional(v.nullable(v.boolean()), false)),
      clientContext: v.optional(v.nullable(v.string())),
      initialSilenceTimeoutInSeconds: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      maxRecordDurationInSeconds: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      maxSilenceTimeoutInSeconds: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      playBeep: v.optional(v.optional(v.nullable(v.boolean()), false)),
      prompts: v.optional(v.array(v.union([MicrosoftGraphPromptSchema, v.nullable(v.object({}))]))),
      stopTones: v.optional(v.array(v.nullable(v.string()))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphRedirect = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.redirect',
    tags: ['communications.Actions'],
    summary: 'Invoke action redirect',
    description:
      "Redirect an incoming call that hasn't been answered or rejected yet. The terms 'redirecting' and 'forwarding' a call are used interchangeably. The bot is expected to redirect the call before the call times out. The current timeout value is 15 seconds.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'call-id': v.string(),
      callbackUri: v.optional(v.nullable(v.string())),
      targets: v.optional(v.array(MicrosoftGraphInvitationParticipantInfoSchema)),
      timeout: v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphReject = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.reject',
    tags: ['communications.Actions'],
    summary: 'Invoke action reject',
    description:
      'Enable a bot to reject an incoming call. The incoming call request can be an invite from a participant in a group call or a peer-to-peer call. If an invite to a group call is received, the notification will contain the **chatInfo** and **meetingInfo** parameters. The bot is expected to answer or reject the call before the call times out. The current timeout value is 15 seconds. This API does not end existing calls that have already been answered. Use delete call to end a call.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'call-id': v.string(),
      callbackUri: v.optional(v.nullable(v.string())),
      reason: v.optional(v.union([MicrosoftGraphRejectReasonSchema, v.nullable(v.object({}))])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphSubscribeToTone = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.subscribeToTone',
    tags: ['communications.Actions'],
    summary: 'Invoke action subscribeToTone',
    description:
      "Subscribe to DTMF (dual-tone multi-frequency signaling). This allows you to be notified when the user presses keys on a 'dialpad'.",
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphTransfer = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.transfer',
    tags: ['communications.Actions'],
    summary: 'Invoke action transfer',
    description:
      'Transfer an active peer-to-peer call or group call. A consultative transfer means that the transferor can inform the person they want to transfer the call to (the transferee), before the transfer is made. This is opposed to transfering the call directly.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'call-id': v.string(),
      transferTarget: v.optional(MicrosoftGraphInvitationParticipantInfoSchema),
      transferee: v.optional(
        v.union([MicrosoftGraphParticipantInfoSchema, v.nullable(v.object({}))]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphUnmute = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.unmute',
    tags: ['communications.Actions'],
    summary: 'Invoke action unmute',
    description:
      'Allow the application to unmute itself. This is a server unmute, meaning that the server will start sending audio packets for this participant to other participants again. For more information about how to handle unmute operations, see unmuteParticipantOperation.',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string(), clientContext: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdMicrosoftGraphUpdateRecordingStatus = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/microsoft.graph.updateRecordingStatus',
    tags: ['communications.Actions'],
    summary: 'Invoke action updateRecordingStatus',
    description:
      "Update the application's recording status associated with a call. This requires the use of the Teams policy-based recording solution.",
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
      status: v.optional(MicrosoftGraphRecordingStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdOperations = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/operations',
    tags: ['communications.call'],
    summary: 'Get operations from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'clientContext',
              'clientContext desc',
              'resultInfo',
              'resultInfo desc',
              'status',
              'status desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'clientContext', 'resultInfo', 'status'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdOperations = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/operations',
    tags: ['communications.call'],
    summary: 'Create new navigation property to operations for communications',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdOperationsCount = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/operations/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdOperationsCommsOperationId = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/operations/{commsOperation-id}',
    tags: ['communications.call'],
    summary: 'Get operations from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      'commsOperation-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'clientContext', 'resultInfo', 'status'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallsCallIdOperationsCommsOperationId = os
  .route({
    method: 'DELETE',
    path: '/communications/calls/{call-id}/operations/{commsOperation-id}',
    tags: ['communications.call'],
    summary: 'Delete navigation property operations for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string(), 'commsOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallsCallIdOperationsCommsOperationId = os
  .route({
    method: 'PATCH',
    path: '/communications/calls/{call-id}/operations/{commsOperation-id}',
    tags: ['communications.call'],
    summary: 'Update the navigation property operations in communications',
  })
  .input(v.object({ 'call-id': v.string(), 'commsOperation-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdParticipants = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/participants',
    tags: ['communications.call'],
    summary: 'List participants',
    description: 'Retrieve a list of participant objects in the call.',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'info',
              'info desc',
              'isInLobby',
              'isInLobby desc',
              'isMuted',
              'isMuted desc',
              'mediaStreams',
              'mediaStreams desc',
              'metadata',
              'metadata desc',
              'recordingInfo',
              'recordingInfo desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'info',
              'isInLobby',
              'isMuted',
              'mediaStreams',
              'metadata',
              'recordingInfo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdParticipants = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/participants',
    tags: ['communications.call'],
    summary: 'Create new navigation property to participants for communications',
    successStatus: 201,
  })
  .input(v.object({ 'call-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdParticipantsCount = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/participants/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'call-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdParticipantsMicrosoftGraphInvite = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/participants/microsoft.graph.invite',
    tags: ['communications.Actions'],
    summary: 'Invoke action invite',
    description:
      'Invite participants to the active call. For more information about how to handle operations, see commsOperation.',
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
      participants: v.optional(v.array(MicrosoftGraphInvitationParticipantInfoSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsCallsCallIdParticipantsParticipantId = os
  .route({
    method: 'GET',
    path: '/communications/calls/{call-id}/participants/{participant-id}',
    tags: ['communications.call'],
    summary: 'Get participants from communications',
  })
  .input(
    v.object({
      'call-id': v.string(),
      'participant-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'info',
              'isInLobby',
              'isMuted',
              'mediaStreams',
              'metadata',
              'recordingInfo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsCallsCallIdParticipantsParticipantId = os
  .route({
    method: 'DELETE',
    path: '/communications/calls/{call-id}/participants/{participant-id}',
    tags: ['communications.call'],
    summary: 'Delete navigation property participants for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'call-id': v.string(), 'participant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsCallsCallIdParticipantsParticipantId = os
  .route({
    method: 'PATCH',
    path: '/communications/calls/{call-id}/participants/{participant-id}',
    tags: ['communications.call'],
    summary: 'Update the navigation property participants in communications',
  })
  .input(v.object({ 'call-id': v.string(), 'participant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphMute = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/participants/{participant-id}/microsoft.graph.mute',
    tags: ['communications.Actions'],
    summary: 'Invoke action mute',
    description:
      'Mute a specific participant in the call. This is a server mute, meaning that the server will drop all audio packets for this participant, even if the participant continues to stream audio. For more information about how to handle mute operations, see muteParticipantOperation.',
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      'participant-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStartHoldMusic = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/participants/{participant-id}/microsoft.graph.startHoldMusic',
    tags: ['communications.Actions'],
    summary: 'Invoke action startHoldMusic',
    description: 'Put a participant on hold and play music in the background.',
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      'participant-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
      customPrompt: v.optional(v.union([MicrosoftGraphPromptSchema, v.nullable(v.object({}))])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsCallsCallIdParticipantsParticipantIdMicrosoftGraphStopHoldMusic = os
  .route({
    method: 'POST',
    path: '/communications/calls/{call-id}/participants/{participant-id}/microsoft.graph.stopHoldMusic',
    tags: ['communications.Actions'],
    summary: 'Invoke action stopHoldMusic',
    description: 'Reincorporate a participant previously put on hold to the call.',
    successStatus: 201,
  })
  .input(
    v.object({
      'call-id': v.string(),
      'participant-id': v.string(),
      clientContext: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsMicrosoftGraphGetPresencesByUserId = os
  .route({
    method: 'POST',
    path: '/communications/microsoft.graph.getPresencesByUserId',
    tags: ['communications.Actions'],
    summary: 'Invoke action getPresencesByUserId',
    description: 'Get the presence information for multiple users.',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetings = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings',
    tags: ['communications.onlineMeeting'],
    summary: 'Get onlineMeeting',
    description:
      'Retrieve the properties and relationships of an onlineMeeting object. For example, you can: Teams live event attendee report is an online meeting artifact. For details, see Online meeting artifacts and permissions.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'allowAttendeeToEnableCamera',
              'allowAttendeeToEnableCamera desc',
              'allowAttendeeToEnableMic',
              'allowAttendeeToEnableMic desc',
              'allowedPresenters',
              'allowedPresenters desc',
              'allowMeetingChat',
              'allowMeetingChat desc',
              'allowTeamworkReactions',
              'allowTeamworkReactions desc',
              'attendeeReport',
              'attendeeReport desc',
              'audioConferencing',
              'audioConferencing desc',
              'broadcastSettings',
              'broadcastSettings desc',
              'chatInfo',
              'chatInfo desc',
              'creationDateTime',
              'creationDateTime desc',
              'endDateTime',
              'endDateTime desc',
              'externalId',
              'externalId desc',
              'isBroadcast',
              'isBroadcast desc',
              'isEntryExitAnnounced',
              'isEntryExitAnnounced desc',
              'joinInformation',
              'joinInformation desc',
              'joinMeetingIdSettings',
              'joinMeetingIdSettings desc',
              'joinWebUrl',
              'joinWebUrl desc',
              'lobbyBypassSettings',
              'lobbyBypassSettings desc',
              'participants',
              'participants desc',
              'recordAutomatically',
              'recordAutomatically desc',
              'startDateTime',
              'startDateTime desc',
              'subject',
              'subject desc',
              'videoTeleconferenceId',
              'videoTeleconferenceId desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'allowAttendeeToEnableCamera',
              'allowAttendeeToEnableMic',
              'allowedPresenters',
              'allowMeetingChat',
              'allowTeamworkReactions',
              'attendeeReport',
              'audioConferencing',
              'broadcastSettings',
              'chatInfo',
              'creationDateTime',
              'endDateTime',
              'externalId',
              'isBroadcast',
              'isEntryExitAnnounced',
              'joinInformation',
              'joinMeetingIdSettings',
              'joinWebUrl',
              'lobbyBypassSettings',
              'participants',
              'recordAutomatically',
              'startDateTime',
              'subject',
              'videoTeleconferenceId',
              'attendanceReports',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'attendanceReports'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsOnlineMeetings = os
  .route({
    method: 'POST',
    path: '/communications/onlineMeetings',
    tags: ['communications.onlineMeeting'],
    summary: 'Create new navigation property to onlineMeetings for communications',
    successStatus: 201,
  })
  .input(MicrosoftGraphOnlineMeetingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsCount = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsOnlineMeetingsMicrosoftGraphCreateOrGet = os
  .route({
    method: 'POST',
    path: '/communications/onlineMeetings/microsoft.graph.createOrGet',
    tags: ['communications.Actions'],
    summary: 'Invoke action createOrGet',
    description:
      'Create an onlineMeeting object with a custom specified external ID. If the external ID already exists, this API will return the onlineMeeting object with that external ID. ',
    successStatus: 201,
  })
  .input(
    v.partial(
      v.object({
        chatInfo: v.union([MicrosoftGraphChatInfoSchema, v.nullable(v.object({}))]),
        endDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        externalId: v.string(),
        participants: v.union([MicrosoftGraphMeetingParticipantsSchema, v.nullable(v.object({}))]),
        startDateTime: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.regex(
              /^[0-9]{4,}-(0[1-9]|1[012])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]([.][0-9]{1,12})?(Z|[+-][0-9][0-9]:[0-9][0-9])$/,
            ),
          ),
        ),
        subject: v.nullable(v.string()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingId = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings/{onlineMeeting-id}',
    tags: ['communications.onlineMeeting'],
    summary: 'Get onlineMeetings from communications',
  })
  .input(
    v.object({
      'onlineMeeting-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'allowAttendeeToEnableCamera',
              'allowAttendeeToEnableMic',
              'allowedPresenters',
              'allowMeetingChat',
              'allowTeamworkReactions',
              'attendeeReport',
              'audioConferencing',
              'broadcastSettings',
              'chatInfo',
              'creationDateTime',
              'endDateTime',
              'externalId',
              'isBroadcast',
              'isEntryExitAnnounced',
              'joinInformation',
              'joinMeetingIdSettings',
              'joinWebUrl',
              'lobbyBypassSettings',
              'participants',
              'recordAutomatically',
              'startDateTime',
              'subject',
              'videoTeleconferenceId',
              'attendanceReports',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'attendanceReports'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsOnlineMeetingsOnlineMeetingId = os
  .route({
    method: 'DELETE',
    path: '/communications/onlineMeetings/{onlineMeeting-id}',
    tags: ['communications.onlineMeeting'],
    summary: 'Delete navigation property onlineMeetings for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'onlineMeeting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsOnlineMeetingsOnlineMeetingId = os
  .route({
    method: 'PATCH',
    path: '/communications/onlineMeetings/{onlineMeeting-id}',
    tags: ['communications.onlineMeeting'],
    summary: 'Update the navigation property onlineMeetings in communications',
  })
  .input(v.object({ 'onlineMeeting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports',
    tags: ['communications.onlineMeeting'],
    summary: 'List meetingAttendanceReports',
    description:
      'Get a list of meetingAttendanceReport objects for an onlineMeeting. Each time an online meeting ends, an attendance report is generated for that session.',
  })
  .input(
    v.object({
      'onlineMeeting-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'meetingEndDateTime',
              'meetingEndDateTime desc',
              'meetingStartDateTime',
              'meetingStartDateTime desc',
              'totalParticipantCount',
              'totalParticipantCount desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'meetingEndDateTime',
              'meetingStartDateTime',
              'totalParticipantCount',
              'attendanceRecords',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'attendanceRecords'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReports = os
  .route({
    method: 'POST',
    path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports',
    tags: ['communications.onlineMeeting'],
    summary: 'Create new navigation property to attendanceReports for communications',
    successStatus: 201,
  })
  .input(v.object({ 'onlineMeeting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsCount = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'onlineMeeting-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os
    .route({
      method: 'GET',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Get attendanceReports from communications',
      description: 'The attendance reports of an online meeting. Read-only.',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'meetingEndDateTime',
                'meetingStartDateTime',
                'totalParticipantCount',
                'attendanceRecords',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'attendanceRecords'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os
    .route({
      method: 'DELETE',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Delete navigation property attendanceReports for communications',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ 'onlineMeeting-id': v.string(), 'meetingAttendanceReport-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportId =
  os
    .route({
      method: 'PATCH',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Update the navigation property attendanceReports in communications',
    })
    .input(v.object({ 'onlineMeeting-id': v.string(), 'meetingAttendanceReport-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords =
  os
    .route({
      method: 'GET',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords',
      tags: ['communications.onlineMeeting'],
      summary: 'List attendanceRecords',
      description: 'Get a list of attendanceRecord objects and their properties.',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'attendanceIntervals',
                'attendanceIntervals desc',
                'emailAddress',
                'emailAddress desc',
                'identity',
                'identity desc',
                'role',
                'role desc',
                'totalAttendanceInSeconds',
                'totalAttendanceInSeconds desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'attendanceIntervals',
                'emailAddress',
                'identity',
                'role',
                'totalAttendanceInSeconds',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecords =
  os
    .route({
      method: 'POST',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords',
      tags: ['communications.onlineMeeting'],
      summary: 'Create new navigation property to attendanceRecords for communications',
      successStatus: 201,
    })
    .input(v.object({ 'onlineMeeting-id': v.string(), 'meetingAttendanceReport-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsCount =
  os
    .route({
      method: 'GET',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os
    .route({
      method: 'GET',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Get attendanceRecords from communications',
      description: 'List of attendance records of an attendance report. Read-only.',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        'attendanceRecord-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'attendanceIntervals',
                'emailAddress',
                'identity',
                'role',
                'totalAttendanceInSeconds',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os
    .route({
      method: 'DELETE',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Delete navigation property attendanceRecords for communications',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        'attendanceRecord-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsOnlineMeetingsOnlineMeetingIdAttendanceReportsMeetingAttendanceReportIdAttendanceRecordsAttendanceRecordId =
  os
    .route({
      method: 'PATCH',
      path: '/communications/onlineMeetings/{onlineMeeting-id}/attendanceReports/{meetingAttendanceReport-id}/attendanceRecords/{attendanceRecord-id}',
      tags: ['communications.onlineMeeting'],
      summary: 'Update the navigation property attendanceRecords in communications',
    })
    .input(
      v.object({
        'onlineMeeting-id': v.string(),
        'meetingAttendanceReport-id': v.string(),
        'attendanceRecord-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport = os
  .route({
    method: 'GET',
    path: '/communications/onlineMeetings/{onlineMeeting-id}/attendeeReport',
    tags: ['communications.onlineMeeting'],
    summary: 'Get attendeeReport for the navigation property onlineMeetings from communications',
    description:
      'The content stream of the attendee report of a Microsoft Teams live event. Read-only.',
  })
  .input(v.object({ 'onlineMeeting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommunicationsOnlineMeetingsOnlineMeetingIdAttendeeReport = os
  .route({
    method: 'PUT',
    path: '/communications/onlineMeetings/{onlineMeeting-id}/attendeeReport',
    tags: ['communications.onlineMeeting'],
    summary: 'Update attendeeReport for the navigation property onlineMeetings in communications',
    description:
      'The content stream of the attendee report of a Microsoft Teams live event. Read-only.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'onlineMeeting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsPresences = os
  .route({
    method: 'GET',
    path: '/communications/presences',
    tags: ['communications.presence'],
    summary: 'Get presences from communications',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'activity',
              'activity desc',
              'availability',
              'availability desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'activity', 'availability'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsPresences = os
  .route({
    method: 'POST',
    path: '/communications/presences',
    tags: ['communications.presence'],
    summary: 'Create new navigation property to presences for communications',
    successStatus: 201,
  })
  .input(MicrosoftGraphPresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsPresencesCount = os
  .route({
    method: 'GET',
    path: '/communications/presences/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommunicationsPresencesPresenceId = os
  .route({
    method: 'GET',
    path: '/communications/presences/{presence-id}',
    tags: ['communications.presence'],
    summary: 'Get presences from communications',
  })
  .input(
    v.object({
      'presence-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'activity', 'availability'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommunicationsPresencesPresenceId = os
  .route({
    method: 'DELETE',
    path: '/communications/presences/{presence-id}',
    tags: ['communications.presence'],
    summary: 'Delete navigation property presences for communications',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'presence-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommunicationsPresencesPresenceId = os
  .route({
    method: 'PATCH',
    path: '/communications/presences/{presence-id}',
    tags: ['communications.presence'],
    summary: 'Update the navigation property presences in communications',
  })
  .input(v.object({ 'presence-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsPresencesPresenceIdMicrosoftGraphClearPresence = os
  .route({
    method: 'POST',
    path: '/communications/presences/{presence-id}/microsoft.graph.clearPresence',
    tags: ['communications.Actions'],
    summary: 'Invoke action clearPresence',
    description:
      "Clear the application's presence session for a user. If it is the user's only presence session, the user's presence will change to `Offline/Offline`. For details about presences sessions, see presence: setPresence.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'presence-id': v.string(), sessionId: v.optional(v.nullable(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsPresencesPresenceIdMicrosoftGraphClearUserPreferredPresence = os
  .route({
    method: 'POST',
    path: '/communications/presences/{presence-id}/microsoft.graph.clearUserPreferredPresence',
    tags: ['communications.Actions'],
    summary: 'Invoke action clearUserPreferredPresence',
    description: 'Clear the preferred availability and activity status for a user.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'presence-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsPresencesPresenceIdMicrosoftGraphSetPresence = os
  .route({
    method: 'POST',
    path: '/communications/presences/{presence-id}/microsoft.graph.setPresence',
    tags: ['communications.Actions'],
    summary: 'Invoke action setPresence',
    description: "Set the state of a user's presence session as an application.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'presence-id': v.string(),
      activity: v.optional(v.string()),
      availability: v.optional(v.string()),
      expirationDuration: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
            v.regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
          ),
        ),
      ),
      sessionId: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommunicationsPresencesPresenceIdMicrosoftGraphSetUserPreferredPresence = os
  .route({
    method: 'POST',
    path: '/communications/presences/{presence-id}/microsoft.graph.setUserPreferredPresence',
    tags: ['communications.Actions'],
    summary: 'Invoke action setUserPreferredPresence',
    description:
      "Set the preferred availability and activity status for a user. If the preferred presence of a user is set, the user's presence shows as the preferred status. Preferred presence takes effect only when at least one presence session exists for the user. Otherwise, the user's presence shows as `Offline`. A presence session is created as a result of a successful setPresence operation, or if the user is signed in on a Microsoft Teams client. For more details, see presence sessions and time-out and expiration.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'presence-id': v.string(),
      activity: v.optional(v.string()),
      availability: v.optional(v.string()),
      expirationDuration: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
            v.regex(/^-?P([0-9]+D)?(T([0-9]+H)?([0-9]+M)?([0-9]+([.][0-9]+)?S)?)?$/),
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
