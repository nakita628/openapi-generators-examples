import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphPrivacySchema,
  MicrosoftGraphSubjectRightsRequestSchema,
} from '../components'

export const getPrivacy = os
  .route({ method: 'GET', path: '/privacy', tags: ['privacy.privacy'], summary: 'Get privacy' })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('subjectRightsRequests'))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'subjectRightsRequests']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'notes', 'team']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Get subjectRightsRequests from privacy',
  })
  .input(
    z.object({
      'subjectRightsRequest-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['*', 'notes', 'team']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'subjectRightsRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property subjectRightsRequests in privacy',
  })
  .input(z.object({ 'subjectRightsRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalAttachment =
  os
    .route({
      method: 'GET',
      path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalAttachment()',
      tags: ['privacy.Functions'],
      summary: 'Invoke function getFinalAttachment',
    })
    .input(z.object({ 'subjectRightsRequest-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdMicrosoftGraphGetFinalReport = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalReport()',
    tags: ['privacy.Functions'],
    summary: 'Invoke function getFinalReport',
  })
  .input(z.object({ 'subjectRightsRequest-id': z.string() }))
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
    z.object({
      'subjectRightsRequest-id': z.string(),
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'author',
                  'author desc',
                  'content',
                  'content desc',
                  'createdDateTime',
                  'createdDateTime desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'author', 'content', 'createdDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'subjectRightsRequest-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesCount = os
  .route({
    method: 'GET',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'subjectRightsRequest-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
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
    z.object({
      'subjectRightsRequest-id': z.string(),
      'authoredNote-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'author', 'content', 'createdDateTime']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'subjectRightsRequest-id': z.string(), 'authoredNote-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPrivacySubjectRightsRequestsSubjectRightsRequestIdNotesAuthoredNoteId = os
  .route({
    method: 'PATCH',
    path: '/privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}',
    tags: ['privacy.subjectRightsRequest'],
    summary: 'Update the navigation property notes in privacy',
  })
  .input(z.object({ 'subjectRightsRequest-id': z.string(), 'authoredNote-id': z.string() }))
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
    z.object({
      'subjectRightsRequest-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
