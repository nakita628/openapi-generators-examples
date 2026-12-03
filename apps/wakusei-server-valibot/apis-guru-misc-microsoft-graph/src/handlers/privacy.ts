import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphPrivacySchema,
  MicrosoftGraphSubjectRightsRequestSchema,
} from '../components'

export const getPrivacy = os
  .route({ method: 'GET', path: '/privacy', tags: ['privacy.privacy'], summary: 'Get privacy' })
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
          v.array(v.literal('subjectRightsRequests')),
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
          v.array(v.picklist(['*', 'subjectRightsRequests'])),
          v.check((input) => new Set(input).size === input.length),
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
          v.array(v.picklist(['*', 'notes', 'team'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Get subjectRightsRequests from privacy',
  })
  .input(
    v.object({
      'subjectRightsRequest-id': v.string(),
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
          v.array(v.picklist(['*', 'notes', 'team'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'subjectRightsRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property subjectRightsRequests in privacy',
  })
  .input(v.object({ 'subjectRightsRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment =
  os
    .route({
      method: 'GET',
      path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalAttachment()',
      tags: ['privacy.Functions'],
      summary: 'Invoke function getFinalAttachment',
    })
    .input(v.object({ 'subjectRightsRequest-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalReport()',
    tags: ['privacy.Functions'],
    summary: 'Invoke function getFinalReport',
  })
  .input(v.object({ 'subjectRightsRequest-id': v.string() }))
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
    v.object({
      'subjectRightsRequest-id': v.string(),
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
              'author',
              'author desc',
              'content',
              'content desc',
              'createdDateTime',
              'createdDateTime desc',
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
          v.array(v.picklist(['id', 'author', 'content', 'createdDateTime'])),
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

export const postPrivacySubjectRightsRequestsSubjectRightsRequestIdNotes = os
  .route({
    method: 'POST',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Create authoredNote',
    description: 'Create a new authoredNote object.',
    successStatus: 201,
  })
  .input(v.object({ 'subjectRightsRequest-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'subjectRightsRequest-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'subjectRightsRequest-id': v.string(),
      'authoredNote-id': v.string(),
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
          v.array(v.picklist(['id', 'author', 'content', 'createdDateTime'])),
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

export const deletePrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'DELETE',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Delete navigation property notes for privacy',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'subjectRightsRequest-id': v.string(), 'authoredNote-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property notes in privacy',
  })
  .input(v.object({ 'subjectRightsRequest-id': v.string(), 'authoredNote-id': v.string() }))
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
    v.object({
      'subjectRightsRequest-id': v.string(),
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
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
