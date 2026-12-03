import { os } from '@orpc/server'
import * as z from 'zod'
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
              .array(z.enum(['delegatedAdminCustomers', 'delegatedAdminRelationships']))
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
              .array(z.enum(['*', 'delegatedAdminCustomers', 'delegatedAdminRelationships']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
                  'displayName',
                  'displayName desc',
                  'tenantId',
                  'tenantId desc',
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
              .array(z.enum(['id', 'displayName', 'tenantId', 'serviceManagementDetails']))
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
              .array(z.enum(['*', 'serviceManagementDetails']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'delegatedAdminCustomer-id': z.string(),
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
              .array(z.enum(['id', 'displayName', 'tenantId', 'serviceManagementDetails']))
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
              .array(z.enum(['*', 'serviceManagementDetails']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'delegatedAdminCustomer-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Update the navigation property delegatedAdminCustomers in tenantRelationships',
  })
  .input(z.object({ 'delegatedAdminCustomer-id': z.string() }))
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
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                    'serviceManagementUrl',
                    'serviceManagementUrl desc',
                    'serviceName',
                    'serviceName desc',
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
                .array(z.enum(['id', 'serviceManagementUrl', 'serviceName']))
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

export const postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Create new navigation property to serviceManagementDetails for tenantRelationships',
      successStatus: 201,
    })
    .input(z.object({ 'delegatedAdminCustomer-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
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
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        'delegatedAdminServiceManagementDetail-id': z.string(),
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
                .array(z.enum(['id', 'serviceManagementUrl', 'serviceName']))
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
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        'delegatedAdminServiceManagementDetail-id': z.string(),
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
      z.object({
        'delegatedAdminCustomer-id': z.string(),
        'delegatedAdminServiceManagementDetail-id': z.string(),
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
                  'accessDetails',
                  'activatedDateTime',
                  'createdDateTime',
                  'customer',
                  'displayName',
                  'duration',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'status',
                  'accessAssignments',
                  'operations',
                  'requests',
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
              .array(z.enum(['*', 'accessAssignments', 'operations', 'requests']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'delegatedAdminRelationship-id': z.string(),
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
                  'accessDetails',
                  'activatedDateTime',
                  'createdDateTime',
                  'customer',
                  'displayName',
                  'duration',
                  'endDateTime',
                  'lastModifiedDateTime',
                  'status',
                  'accessAssignments',
                  'operations',
                  'requests',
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
              .array(z.enum(['*', 'accessAssignments', 'operations', 'requests']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Update the navigation property delegatedAdminRelationships in tenantRelationships',
  })
  .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                    'accessContainer',
                    'accessContainer desc',
                    'accessDetails',
                    'accessDetails desc',
                    'createdDateTime',
                    'createdDateTime desc',
                    'lastModifiedDateTime',
                    'lastModifiedDateTime desc',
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
                    'accessContainer',
                    'accessDetails',
                    'createdDateTime',
                    'lastModifiedDateTime',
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
    .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminAccessAssignment-id': z.string(),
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
                    'accessContainer',
                    'accessDetails',
                    'createdDateTime',
                    'lastModifiedDateTime',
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminAccessAssignment-id': z.string(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminAccessAssignment-id': z.string(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                    'createdDateTime',
                    'createdDateTime desc',
                    'data',
                    'data desc',
                    'lastModifiedDateTime',
                    'lastModifiedDateTime desc',
                    'operationType',
                    'operationType desc',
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
                    'createdDateTime',
                    'data',
                    'lastModifiedDateTime',
                    'operationType',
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

export const postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Create new navigation property to operations for tenantRelationships',
      successStatus: 201,
    })
    .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipOperation-id': z.string(),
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
                    'createdDateTime',
                    'data',
                    'lastModifiedDateTime',
                    'operationType',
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipOperation-id': z.string(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipOperation-id': z.string(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        $skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
                    'action',
                    'action desc',
                    'createdDateTime',
                    'createdDateTime desc',
                    'lastModifiedDateTime',
                    'lastModifiedDateTime desc',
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
                  z.enum(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
    .input(z.object({ 'delegatedAdminRelationship-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipRequest-id': z.string(),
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
                  z.enum(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipRequest-id': z.string(),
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
      z.object({
        'delegatedAdminRelationship-id': z.string(),
        'delegatedAdminRelationshipRequest-id': z.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
