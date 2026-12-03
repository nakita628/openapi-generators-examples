import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAdminSchema,
  MicrosoftGraphServiceAnnouncementSchema,
  MicrosoftGraphServiceHealthIssueSchema,
  MicrosoftGraphServiceHealthSchema,
  MicrosoftGraphServiceUpdateMessageSchema,
} from '../components'

export const getAdmin = os
  .route({ method: 'GET', path: '/admin', tags: ['admin.admin'], summary: 'Get admin' })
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
              .array(z.literal('serviceAnnouncement'))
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
              .array(z.enum(['*', 'serviceAnnouncement']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdmin = os
  .route({ method: 'PATCH', path: '/admin', tags: ['admin.admin'], summary: 'Update admin' })
  .input(MicrosoftGraphAdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncement = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get serviceAnnouncement from admin',
    description: 'A container for service communications resources. Read-only.',
  })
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
              .array(z.enum(['id', 'healthOverviews', 'issues', 'messages']))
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
              .array(z.enum(['*', 'healthOverviews', 'issues', 'messages']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncement = os
  .route({
    method: 'DELETE',
    path: '/admin/serviceAnnouncement',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Delete navigation property serviceAnnouncement for admin',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncement = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property serviceAnnouncement in admin',
  })
  .input(MicrosoftGraphServiceAnnouncementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviews = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews',
    tags: ['admin.serviceAnnouncement'],
    summary: 'List healthOverviews',
    description:
      'Retrieve the serviceHealth resources from the **healthOverviews** navigation property. This operation provides the health report of all subscribed services for a tenant.',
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
              .array(z.enum(['id', 'id desc', 'service', 'service desc', 'status', 'status desc']))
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
              .array(z.enum(['id', 'service', 'status', 'issues']))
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
            z.array(z.enum(['*', 'issues'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementHealthOverviews = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/healthOverviews',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to healthOverviews for admin',
    successStatus: 201,
  })
  .input(MicrosoftGraphServiceHealthSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthId = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get healthOverviews from admin',
    description:
      'A collection of service health information for tenant. This property is a contained navigation property, it is nullable and readonly.',
  })
  .input(
    z.object({
      'serviceHealth-id': z.string(),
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
              .array(z.enum(['id', 'service', 'status', 'issues']))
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
            z.array(z.enum(['*', 'issues'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncementHealthOverviewsServiceHealthId = os
  .route({
    method: 'DELETE',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Delete navigation property healthOverviews for admin',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'serviceHealth-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property healthOverviews in admin',
  })
  .input(z.object({ 'serviceHealth-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get issues from admin',
    description:
      'A collection of issues that happened on the service, with detailed information for each issue.',
  })
  .input(
    z.object({
      'serviceHealth-id': z.string(),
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
                  'details',
                  'details desc',
                  'endDateTime',
                  'endDateTime desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'startDateTime',
                  'startDateTime desc',
                  'title',
                  'title desc',
                  'classification',
                  'classification desc',
                  'feature',
                  'feature desc',
                  'featureGroup',
                  'featureGroup desc',
                  'impactDescription',
                  'impactDescription desc',
                  'isResolved',
                  'isResolved desc',
                  'origin',
                  'origin desc',
                  'posts',
                  'posts desc',
                  'service',
                  'service desc',
                  'status',
                  'status desc',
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
                  'details',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'startDateTime',
                  'title',
                  'classification',
                  'feature',
                  'featureGroup',
                  'impactDescription',
                  'isResolved',
                  'origin',
                  'posts',
                  'service',
                  'status',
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssues = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to issues for admin',
    successStatus: 201,
  })
  .input(z.object({ 'serviceHealth-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'serviceHealth-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os
    .route({
      method: 'GET',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Get issues from admin',
      description:
        'A collection of issues that happened on the service, with detailed information for each issue.',
    })
    .input(
      z.object({
        'serviceHealth-id': z.string(),
        'serviceHealthIssue-id': z.string(),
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
                    'details',
                    'endDateTime',
                    'lastModifiedDateTime',
                    'startDateTime',
                    'title',
                    'classification',
                    'feature',
                    'featureGroup',
                    'impactDescription',
                    'isResolved',
                    'origin',
                    'posts',
                    'service',
                    'status',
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
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os
    .route({
      method: 'DELETE',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Delete navigation property issues for admin',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ 'serviceHealth-id': z.string(), 'serviceHealthIssue-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os
    .route({
      method: 'PATCH',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Update the navigation property issues in admin',
    })
    .input(z.object({ 'serviceHealth-id': z.string(), 'serviceHealthIssue-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport =
  os
    .route({
      method: 'GET',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}/microsoft.graph.incidentReport()',
      tags: ['admin.Functions'],
      summary: 'Invoke function incidentReport',
    })
    .input(z.object({ 'serviceHealth-id': z.string(), 'serviceHealthIssue-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementIssues = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/issues',
    tags: ['admin.serviceAnnouncement'],
    summary: 'List issues',
    description:
      'Retrieve serviceHealthIssue resources from the **issues** navigation property. This operation retrieves information about all service health issues that exist for the tenant.',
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
                  'details',
                  'details desc',
                  'endDateTime',
                  'endDateTime desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'startDateTime',
                  'startDateTime desc',
                  'title',
                  'title desc',
                  'classification',
                  'classification desc',
                  'feature',
                  'feature desc',
                  'featureGroup',
                  'featureGroup desc',
                  'impactDescription',
                  'impactDescription desc',
                  'isResolved',
                  'isResolved desc',
                  'origin',
                  'origin desc',
                  'posts',
                  'posts desc',
                  'service',
                  'service desc',
                  'status',
                  'status desc',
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
                  'details',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'startDateTime',
                  'title',
                  'classification',
                  'feature',
                  'featureGroup',
                  'impactDescription',
                  'isResolved',
                  'origin',
                  'posts',
                  'service',
                  'status',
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementIssues = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/issues',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to issues for admin',
    successStatus: 201,
  })
  .input(MicrosoftGraphServiceHealthIssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementIssuesCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/issues/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementIssuesServiceHealthIssueId = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get issues from admin',
    description:
      'A collection of service issues for tenant. This property is a contained navigation property, it is nullable and readonly.',
  })
  .input(
    z.object({
      'serviceHealthIssue-id': z.string(),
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
                  'details',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'startDateTime',
                  'title',
                  'classification',
                  'feature',
                  'featureGroup',
                  'impactDescription',
                  'isResolved',
                  'origin',
                  'posts',
                  'service',
                  'status',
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncementIssuesServiceHealthIssueId = os
  .route({
    method: 'DELETE',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Delete navigation property issues for admin',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'serviceHealthIssue-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementIssuesServiceHealthIssueId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property issues in admin',
  })
  .input(z.object({ 'serviceHealthIssue-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}/microsoft.graph.incidentReport()',
    tags: ['admin.Functions'],
    summary: 'Invoke function incidentReport',
  })
  .input(z.object({ 'serviceHealthIssue-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessages = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages',
    tags: ['admin.serviceAnnouncement'],
    summary: 'List serviceAnnouncement messages',
    description:
      'Retrieve the serviceUpdateMessage resources from the **messages** navigation property. This operation retrieves all service update messages that exist for the tenant.',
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
                  'details',
                  'details desc',
                  'endDateTime',
                  'endDateTime desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'startDateTime',
                  'startDateTime desc',
                  'title',
                  'title desc',
                  'actionRequiredByDateTime',
                  'actionRequiredByDateTime desc',
                  'attachmentsArchive',
                  'attachmentsArchive desc',
                  'body',
                  'body desc',
                  'category',
                  'category desc',
                  'hasAttachments',
                  'hasAttachments desc',
                  'isMajorChange',
                  'isMajorChange desc',
                  'services',
                  'services desc',
                  'severity',
                  'severity desc',
                  'tags',
                  'tags desc',
                  'viewPoint',
                  'viewPoint desc',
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
                  'details',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'startDateTime',
                  'title',
                  'actionRequiredByDateTime',
                  'attachmentsArchive',
                  'body',
                  'category',
                  'hasAttachments',
                  'isMajorChange',
                  'services',
                  'severity',
                  'tags',
                  'viewPoint',
                  'attachments',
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
            z.array(z.enum(['*', 'attachments'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessages = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to messages for admin',
    successStatus: 201,
  })
  .input(MicrosoftGraphServiceUpdateMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphArchive = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.archive',
    tags: ['admin.Actions'],
    summary: 'Invoke action archive',
    description: 'Archive a list of serviceUpdateMessages for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphFavorite = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.favorite',
    tags: ['admin.Actions'],
    summary: 'Invoke action favorite',
    description:
      'Change the status of a list of serviceUpdateMessages to favorite for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphMarkRead = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.markRead',
    tags: ['admin.Actions'],
    summary: 'Invoke action markRead',
    description: 'Mark a list of serviceUpdateMessages as **read** for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphMarkUnread = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.markUnread',
    tags: ['admin.Actions'],
    summary: 'Invoke action markUnread',
    description: 'Mark a list of serviceUpdateMessages as **unread** for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphUnarchive = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.unarchive',
    tags: ['admin.Actions'],
    summary: 'Invoke action unarchive',
    description: 'Unarchive a list of serviceUpdateMessages for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesMicrosoftGraphUnfavorite = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/microsoft.graph.unfavorite',
    tags: ['admin.Actions'],
    summary: 'Invoke action unfavorite',
    description: 'Remove the favorite status of serviceUpdateMessages for the signed in user.',
    successStatus: 201,
  })
  .input(z.object({ messageIds: z.array(z.string().nullable()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageId = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get messages from admin',
    description:
      'A collection of service messages for tenant. This property is a contained navigation property, it is nullable and readonly.',
  })
  .input(
    z.object({
      'serviceUpdateMessage-id': z.string(),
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
                  'details',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'startDateTime',
                  'title',
                  'actionRequiredByDateTime',
                  'attachmentsArchive',
                  'body',
                  'category',
                  'hasAttachments',
                  'isMajorChange',
                  'services',
                  'severity',
                  'tags',
                  'viewPoint',
                  'attachments',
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
            z.array(z.enum(['*', 'attachments'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncementMessagesServiceUpdateMessageId = os
  .route({
    method: 'DELETE',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Delete navigation property messages for admin',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementMessagesServiceUpdateMessageId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property messages in admin',
  })
  .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments',
    tags: ['admin.serviceAnnouncement'],
    summary: 'List attachments',
    description: 'Get the list of attachments associated with a service message.',
  })
  .input(
    z.object({
      'serviceUpdateMessage-id': z.string(),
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
                  'content',
                  'content desc',
                  'contentType',
                  'contentType desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'name',
                  'name desc',
                  'size',
                  'size desc',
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
                z.enum(['id', 'content', 'contentType', 'lastModifiedDateTime', 'name', 'size']),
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to attachments for admin',
    successStatus: 201,
  })
  .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'serviceUpdateMessage-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os
    .route({
      method: 'GET',
      path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/{serviceAnnouncementAttachment-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Get attachments from admin',
      description: 'A collection of serviceAnnouncementAttachments.',
    })
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        'serviceAnnouncementAttachment-id': z.string(),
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
                  z.enum(['id', 'content', 'contentType', 'lastModifiedDateTime', 'name', 'size']),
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
              z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os
    .route({
      method: 'DELETE',
      path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/{serviceAnnouncementAttachment-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Delete navigation property attachments for admin',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        'serviceAnnouncementAttachment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentId =
  os
    .route({
      method: 'PATCH',
      path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/{serviceAnnouncementAttachment-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Update the navigation property attachments in admin',
    })
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        'serviceAnnouncementAttachment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent =
  os
    .route({
      method: 'GET',
      path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/{serviceAnnouncementAttachment-id}/content',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Get content for the navigation property attachments from admin',
      description: 'The attachment content.',
    })
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        'serviceAnnouncementAttachment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsServiceAnnouncementAttachmentIdContent =
  os
    .route({
      method: 'PUT',
      path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/{serviceAnnouncementAttachment-id}/content',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Update content for the navigation property attachments in admin',
      description: 'The attachment content.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'serviceUpdateMessage-id': z.string(),
        'serviceAnnouncementAttachment-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachmentsArchive',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Get attachmentsArchive for the navigation property messages from admin',
    description: 'The zip file that contains all attachments for a message.',
  })
  .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsArchive = os
  .route({
    method: 'PUT',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachmentsArchive',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update attachmentsArchive for the navigation property messages in admin',
    description: 'The zip file that contains all attachments for a message.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'serviceUpdateMessage-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
