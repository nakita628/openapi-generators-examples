import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'serviceAnnouncement'[]").narrow(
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
          type("'*' | 'serviceAnnouncement'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'healthOverviews' | 'issues' | 'messages'")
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
          type("'*' | 'healthOverviews' | 'issues' | 'messages'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
          type("'id' | 'id desc' | 'service' | 'service desc' | 'status' | 'status desc'")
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
          type("'id' | 'service' | 'status' | 'issues'")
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
          type("'*' | 'issues'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'serviceHealth-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'service' | 'status' | 'issues'")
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
          type("'*' | 'issues'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'serviceHealth-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property healthOverviews in admin',
  })
  .input(type({ 'serviceHealth-id': type('string') }))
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
    type({
      'serviceHealth-id': type('string'),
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
            "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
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
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'serviceHealth-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'serviceHealth-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
      type({
        'serviceHealth-id': type('string'),
        'serviceHealthIssue-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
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
            type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
        ),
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
    .input(type({ 'serviceHealth-id': type('string'), 'serviceHealthIssue-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueId =
  os
    .route({
      method: 'PATCH',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}',
      tags: ['admin.serviceAnnouncement'],
      summary: 'Update the navigation property issues in admin',
    })
    .input(type({ 'serviceHealth-id': type('string'), 'serviceHealthIssue-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementHealthOverviewsServiceHealthIdIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport =
  os
    .route({
      method: 'GET',
      path: '/admin/serviceAnnouncement/healthOverviews/{serviceHealth-id}/issues/{serviceHealthIssue-id}/microsoft.graph.incidentReport()',
      tags: ['admin.Functions'],
      summary: 'Invoke function incidentReport',
    })
    .input(type({ 'serviceHealth-id': type('string'), 'serviceHealthIssue-id': type('string') }))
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
            "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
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
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
    type({
      'serviceHealthIssue-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'details' | 'endDateTime' | 'lastModifiedDateTime' | 'startDateTime' | 'title' | 'classification' | 'feature' | 'featureGroup' | 'impactDescription' | 'isResolved' | 'origin' | 'posts' | 'service' | 'status'",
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
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'serviceHealthIssue-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementIssuesServiceHealthIssueId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property issues in admin',
  })
  .input(type({ 'serviceHealthIssue-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementIssuesServiceHealthIssueIdMicrosoftGraphIncidentReport = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/issues/{serviceHealthIssue-id}/microsoft.graph.incidentReport()',
    tags: ['admin.Functions'],
    summary: 'Invoke function incidentReport',
  })
  .input(type({ 'serviceHealthIssue-id': type('string') }))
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
          type("'*' | 'attachments'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
  .input(type({ 'messageIds?': type('string | null').array() }))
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
    type({
      'serviceUpdateMessage-id': type('string'),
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
          type("'*' | 'attachments'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'serviceUpdateMessage-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminServiceAnnouncementMessagesServiceUpdateMessageId = os
  .route({
    method: 'PATCH',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Update the navigation property messages in admin',
  })
  .input(type({ 'serviceUpdateMessage-id': type('string') }))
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
    type({
      'serviceUpdateMessage-id': type('string'),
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
            "'id' | 'id desc' | 'content' | 'content desc' | 'contentType' | 'contentType desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'name' | 'name desc' | 'size' | 'size desc'",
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
          type("'id' | 'content' | 'contentType' | 'lastModifiedDateTime' | 'name' | 'size'")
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

export const postAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachments = os
  .route({
    method: 'POST',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments',
    tags: ['admin.serviceAnnouncement'],
    summary: 'Create new navigation property to attachments for admin',
    successStatus: 201,
  })
  .input(type({ 'serviceUpdateMessage-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminServiceAnnouncementMessagesServiceUpdateMessageIdAttachmentsCount = os
  .route({
    method: 'GET',
    path: '/admin/serviceAnnouncement/messages/{serviceUpdateMessage-id}/attachments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({
      'serviceUpdateMessage-id': type('string'),
      '$search?': type('string'),
      '$filter?': type('string'),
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
      type({
        'serviceUpdateMessage-id': type('string'),
        'serviceAnnouncementAttachment-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'content' | 'contentType' | 'lastModifiedDateTime' | 'name' | 'size'")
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
      type({
        'serviceUpdateMessage-id': type('string'),
        'serviceAnnouncementAttachment-id': type('string'),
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
      type({
        'serviceUpdateMessage-id': type('string'),
        'serviceAnnouncementAttachment-id': type('string'),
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
      type({
        'serviceUpdateMessage-id': type('string'),
        'serviceAnnouncementAttachment-id': type('string'),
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
      type({
        'serviceUpdateMessage-id': type('string'),
        'serviceAnnouncementAttachment-id': type('string'),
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
  .input(type({ 'serviceUpdateMessage-id': type('string') }))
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
  .input(type({ 'serviceUpdateMessage-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
