import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphDelegatedAdminCustomerSchema,
  MicrosoftGraphDelegatedAdminRelationshipSchema,
  MicrosoftGraphTenantRelationshipSchema,
} from '../components'

export const getTenantRelationships = os
  .route({
    method: 'GET',
    path: '/tenantRelationships',
    tags: ['tenantRelationships.tenantRelationship'],
    summary: 'Get tenantRelationships',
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
          type("'delegatedAdminCustomers' | 'delegatedAdminRelationships'")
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
          type("'*' | 'delegatedAdminCustomers' | 'delegatedAdminRelationships'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationships = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships',
    tags: ['tenantRelationships.tenantRelationship'],
    summary: 'Update tenantRelationships',
  })
  .input(MicrosoftGraphTenantRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomers = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminCustomers',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'List delegatedAdminCustomers',
    description: 'Get a list of the delegatedAdminCustomer objects and their properties.',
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
            "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'tenantId' | 'tenantId desc'",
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
          type("'id' | 'displayName' | 'tenantId' | 'serviceManagementDetails'")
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
          type("'*' | 'serviceManagementDetails'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantRelationshipsDelegatedAdminCustomers = os
  .route({
    method: 'POST',
    path: '/tenantRelationships/delegatedAdminCustomers',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Create new navigation property to delegatedAdminCustomers for tenantRelationships',
    successStatus: 201,
  })
  .input(MicrosoftGraphDelegatedAdminCustomerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersCount = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminCustomers/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Get delegatedAdminCustomers from tenantRelationships',
    description: 'The customer who has a delegated admin relationship with a Microsoft partner.',
  })
  .input(
    type({
      'delegatedAdminCustomer-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'displayName' | 'tenantId' | 'serviceManagementDetails'")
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
          type("'*' | 'serviceManagementDetails'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId = os
  .route({
    method: 'DELETE',
    path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Delete navigation property delegatedAdminCustomers for tenantRelationships',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'delegatedAdminCustomer-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Update the navigation property delegatedAdminCustomers in tenantRelationships',
  })
  .input(type({ 'delegatedAdminCustomer-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'List serviceManagementDetails',
      description:
        'Get a list of the delegatedAdminServiceManagementDetail objects and their properties.',
    })
    .input(
      type({
        'delegatedAdminCustomer-id': type('string'),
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
              "'id' | 'id desc' | 'serviceManagementUrl' | 'serviceManagementUrl desc' | 'serviceName' | 'serviceName desc'",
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
            type("'id' | 'serviceManagementUrl' | 'serviceName'")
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

export const postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Create new navigation property to serviceManagementDetails for tenantRelationships',
      successStatus: 201,
    })
    .input(type({ 'delegatedAdminCustomer-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      type({
        'delegatedAdminCustomer-id': type('string'),
        '$search?': type('string'),
        '$filter?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/{delegatedAdminServiceManagementDetail-id}',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Get serviceManagementDetails from tenantRelationships',
      description:
        "Contains the management details of a service in the customer tenant that's managed by delegated administration.",
    })
    .input(
      type({
        'delegatedAdminCustomer-id': type('string'),
        'delegatedAdminServiceManagementDetail-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'serviceManagementUrl' | 'serviceName'")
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

export const deleteTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId =
  os
    .route({
      method: 'DELETE',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/{delegatedAdminServiceManagementDetail-id}',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Delete navigation property serviceManagementDetails for tenantRelationships',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'delegatedAdminCustomer-id': type('string'),
        'delegatedAdminServiceManagementDetail-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsDelegatedAdminServiceManagementDetailId =
  os
    .route({
      method: 'PATCH',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/{delegatedAdminServiceManagementDetail-id}',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Update the navigation property serviceManagementDetails in tenantRelationships',
    })
    .input(
      type({
        'delegatedAdminCustomer-id': type('string'),
        'delegatedAdminServiceManagementDetail-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationships = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminRelationships',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'List delegatedAdminRelationships',
    description: 'Get a list of the delegatedAdminRelationship objects and their properties.',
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
              'accessDetails',
              'accessDetails desc',
              'activatedDateTime',
              'activatedDateTime desc',
              'createdDateTime',
              'createdDateTime desc',
              'customer',
              'customer desc',
              'displayName',
              'displayName desc',
              'duration',
              'duration desc',
              'endDateTime',
              'endDateTime desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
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
            "'id' | 'accessDetails' | 'activatedDateTime' | 'createdDateTime' | 'customer' | 'displayName' | 'duration' | 'endDateTime' | 'lastModifiedDateTime' | 'status' | 'accessAssignments' | 'operations' | 'requests'",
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
          type("'*' | 'accessAssignments' | 'operations' | 'requests'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenantRelationshipsDelegatedAdminRelationships = os
  .route({
    method: 'POST',
    path: '/tenantRelationships/delegatedAdminRelationships',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Create delegatedAdminRelationship',
    description: 'Create a new delegatedAdminRelationship object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphDelegatedAdminRelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsCount = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminRelationships/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId = os
  .route({
    method: 'GET',
    path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Get delegatedAdminRelationships from tenantRelationships',
    description:
      'The details of the delegated administrative privileges that a Microsoft partner has in a customer tenant.',
  })
  .input(
    type({
      'delegatedAdminRelationship-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'accessDetails' | 'activatedDateTime' | 'createdDateTime' | 'customer' | 'displayName' | 'duration' | 'endDateTime' | 'lastModifiedDateTime' | 'status' | 'accessAssignments' | 'operations' | 'requests'",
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
          type("'*' | 'accessAssignments' | 'operations' | 'requests'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId = os
  .route({
    method: 'DELETE',
    path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Delete navigation property delegatedAdminRelationships for tenantRelationships',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'delegatedAdminRelationship-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Update the navigation property delegatedAdminRelationships in tenantRelationships',
  })
  .input(type({ 'delegatedAdminRelationship-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'List accessAssignments',
      description: 'Get a list of the delegatedAdminAccessAssignment objects and their properties.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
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
              "'id' | 'id desc' | 'accessContainer' | 'accessContainer desc' | 'accessDetails' | 'accessDetails desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'status' | 'status desc'",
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
              "'id' | 'accessContainer' | 'accessDetails' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'",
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

export const postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignments =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Create accessAssignments',
      description: 'Create a new delegatedAdminAccessAssignment object.',
      successStatus: 201,
    })
    .input(type({ 'delegatedAdminRelationship-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        '$search?': type('string'),
        '$filter?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/{delegatedAdminAccessAssignment-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Get accessAssignments from tenantRelationships',
      description: 'The access assignments associated with the delegated admin relationship.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminAccessAssignment-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'accessContainer' | 'accessDetails' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'",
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

export const deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId =
  os
    .route({
      method: 'DELETE',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/{delegatedAdminAccessAssignment-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Delete navigation property accessAssignments for tenantRelationships',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminAccessAssignment-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsDelegatedAdminAccessAssignmentId =
  os
    .route({
      method: 'PATCH',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/{delegatedAdminAccessAssignment-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Update the navigation property accessAssignments in tenantRelationships',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminAccessAssignment-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'List operations',
      description:
        'Get a list of the delegatedAdminRelationshipOperation objects and their properties.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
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
              "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'data' | 'data desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'operationType' | 'operationType desc' | 'status' | 'status desc'",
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
              "'id' | 'createdDateTime' | 'data' | 'lastModifiedDateTime' | 'operationType' | 'status'",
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

export const postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Create new navigation property to operations for tenantRelationships',
      successStatus: 201,
    })
    .input(type({ 'delegatedAdminRelationship-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        '$search?': type('string'),
        '$filter?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/{delegatedAdminRelationshipOperation-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Get operations from tenantRelationships',
      description: 'The long running operations associated with the delegated admin relationship.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipOperation-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'id' | 'createdDateTime' | 'data' | 'lastModifiedDateTime' | 'operationType' | 'status'",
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

export const deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId =
  os
    .route({
      method: 'DELETE',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/{delegatedAdminRelationshipOperation-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Delete navigation property operations for tenantRelationships',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipOperation-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsDelegatedAdminRelationshipOperationId =
  os
    .route({
      method: 'PATCH',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/{delegatedAdminRelationshipOperation-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Update the navigation property operations in tenantRelationships',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipOperation-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'List requests',
      description:
        'Get a list of the delegatedAdminRelationshipRequest objects and their properties.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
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
              "'id' | 'id desc' | 'action' | 'action desc' | 'createdDateTime' | 'createdDateTime desc' | 'lastModifiedDateTime' | 'lastModifiedDateTime desc' | 'status' | 'status desc'",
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
            type("'id' | 'action' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'")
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

export const postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequests =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Create requests',
      description: 'Create a new delegatedAdminRelationshipRequest object.',
      successStatus: 201,
    })
    .input(type({ 'delegatedAdminRelationship-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        '$search?': type('string'),
        '$filter?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/{delegatedAdminRelationshipRequest-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Get requests from tenantRelationships',
      description: 'The requests associated with the delegated admin relationship.',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipRequest-id': type('string'),
        '$select?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'id' | 'action' | 'createdDateTime' | 'lastModifiedDateTime' | 'status'")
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

export const deleteTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId =
  os
    .route({
      method: 'DELETE',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/{delegatedAdminRelationshipRequest-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Delete navigation property requests for tenantRelationships',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipRequest-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsDelegatedAdminRelationshipRequestId =
  os
    .route({
      method: 'PATCH',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/{delegatedAdminRelationshipRequest-id}',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Update the navigation property requests in tenantRelationships',
    })
    .input(
      type({
        'delegatedAdminRelationship-id': type('string'),
        'delegatedAdminRelationshipRequest-id': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
