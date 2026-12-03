import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphPrivacySchema,
  MicrosoftGraphSubjectRightsRequestSchema,
} from '../components'

export const getPrivacy = os
  .route({ method: 'GET', path: '/privacy', tags: ['privacy.privacy'], summary: 'Get privacy' })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'subjectRightsRequests'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'subjectRightsRequests'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacy = os
  .route({
    method: 'PATCH',
    path: '/privacy',
    tags: ['privacy.privacy'],
    summary: 'Update privacy',
  })
  .input(MicrosoftGraphPrivacySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequests = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'List subjectRightsRequests',
    description: 'Get a list of subjectRightsRequest objects and their properties.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'id desc',
              'assignedTo',
              'assignedTo desc',
              'closedDateTime',
              'closedDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'dataSubject',
              'dataSubject desc',
              'dataSubjectType',
              'dataSubjectType desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'history',
              'history desc',
              'insight',
              'insight desc',
              'internalDueDateTime',
              'internalDueDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'regulations',
              'regulations desc',
              'stages',
              'stages desc',
              'status',
              'status desc',
              'type',
              'type desc',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'assignedTo',
              'closedDateTime',
              'createdBy',
              'createdDateTime',
              'dataSubject',
              'dataSubjectType',
              'description',
              'displayName',
              'history',
              'insight',
              'internalDueDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'regulations',
              'stages',
              'status',
              'type',
              'notes',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'notes' | 'team'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrivacySubjectRightsRequests = os
  .route({
    method: 'POST',
    path: '/privacy/subjectRightsRequests',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Create subjectRightsRequest',
    description: 'Create a new subjectRightsRequest object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphSubjectRightsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsCount = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Get subjectRightsRequests from privacy',
  })
  .input(
    type({
      'subjectRightsRequest-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'assignedTo',
              'closedDateTime',
              'createdBy',
              'createdDateTime',
              'dataSubject',
              'dataSubjectType',
              'description',
              'displayName',
              'history',
              'insight',
              'internalDueDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'regulations',
              'stages',
              'status',
              'type',
              'notes',
              'team',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*' | 'notes' | 'team'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'DELETE',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Delete navigation property subjectRightsRequests for privacy',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'subjectRightsRequest-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property subjectRightsRequests in privacy',
  })
  .input(type({ 'subjectRightsRequest-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment =
  os
    .route({
      method: 'GET',
      path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalAttachment()',
      tags: ['privacy.Functions'],
      summary: 'Invoke function getFinalAttachment',
    })
    .input(type({ 'subjectRightsRequest-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalReport()',
    tags: ['privacy.Functions'],
    summary: 'Invoke function getFinalReport',
  })
  .input(type({ 'subjectRightsRequest-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'List notes',
    description: 'Get the list of authored notes assoicated with a subject rights request. ',
  })
  .input(
    type({
      'subjectRightsRequest-id': type('string'),
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'author' | 'author desc' | 'content' | 'content desc' | 'createdDateTime' | 'createdDateTime desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'author' | 'content' | 'createdDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes = os
  .route({
    method: 'POST',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Create authoredNote',
    description: 'Create a new authoredNote object.',
    successStatus: 201,
  })
  .input(type({ 'subjectRightsRequest-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'subjectRightsRequest-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Get notes from privacy',
    description: 'List of notes associcated with the request.',
  })
  .input(
    type({
      'subjectRightsRequest-id': type('string'),
      'authoredNote-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'author' | 'content' | 'createdDateTime'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'DELETE',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Delete navigation property notes for privacy',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'subjectRightsRequest-id': type('string'), 'authoredNote-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property notes in privacy',
  })
  .input(type({ 'subjectRightsRequest-id': type('string'), 'authoredNote-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdTeam = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/team',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Get team from privacy',
    description: 'Information about the Microsoft Teams team that was created for the request.',
  })
  .input(
    type({
      'subjectRightsRequest-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'id',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'funSettings',
              'guestSettings',
              'internalId',
              'isArchived',
              'memberSettings',
              'messagingSettings',
              'specialization',
              'summary',
              'tenantId',
              'visibility',
              'webUrl',
              'allChannels',
              'channels',
              'group',
              'incomingChannels',
              'installedApps',
              'members',
              'operations',
              'photo',
              'primaryChannel',
              'tags',
              'template',
              'schedule',
            ),
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'*' | 'allChannels' | 'channels' | 'group' | 'incomingChannels' | 'installedApps' | 'members' | 'operations' | 'photo' | 'primaryChannel' | 'tags' | 'template' | 'schedule'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
