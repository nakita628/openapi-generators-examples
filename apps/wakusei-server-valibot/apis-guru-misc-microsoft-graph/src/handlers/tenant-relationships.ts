import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.array(v.picklist(['delegatedAdminCustomers', 'delegatedAdminRelationships'])),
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
          v.array(v.picklist(['*', 'delegatedAdminCustomers', 'delegatedAdminRelationships'])),
          v.check((input) => new Set(input).size === input.length),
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
              'displayName',
              'displayName desc',
              'tenantId',
              'tenantId desc',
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
          v.array(v.picklist(['id', 'displayName', 'tenantId', 'serviceManagementDetails'])),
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
          v.array(v.picklist(['*', 'serviceManagementDetails'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'delegatedAdminCustomer-id': v.string(),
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
          v.array(v.picklist(['id', 'displayName', 'tenantId', 'serviceManagementDetails'])),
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
          v.array(v.picklist(['*', 'serviceManagementDetails'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'delegatedAdminCustomer-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}',
    tags: ['tenantRelationships.delegatedAdminCustomer'],
    summary: 'Update the navigation property delegatedAdminCustomers in tenantRelationships',
  })
  .input(v.object({ 'delegatedAdminCustomer-id': v.string() }))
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
      v.object({
        'delegatedAdminCustomer-id': v.string(),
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
                'serviceManagementUrl',
                'serviceManagementUrl desc',
                'serviceName',
                'serviceName desc',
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
            v.array(v.picklist(['id', 'serviceManagementUrl', 'serviceName'])),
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

export const postTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetails =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails',
      tags: ['tenantRelationships.delegatedAdminCustomer'],
      summary: 'Create new navigation property to serviceManagementDetails for tenantRelationships',
      successStatus: 201,
    })
    .input(v.object({ 'delegatedAdminCustomer-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminCustomersDelegatedAdminCustomerIdServiceManagementDetailsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminCustomers/{delegatedAdminCustomer-id}/serviceManagementDetails/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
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
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        'delegatedAdminServiceManagementDetail-id': v.string(),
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
            v.array(v.picklist(['id', 'serviceManagementUrl', 'serviceName'])),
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
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        'delegatedAdminServiceManagementDetail-id': v.string(),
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
      v.object({
        'delegatedAdminCustomer-id': v.string(),
        'delegatedAdminServiceManagementDetail-id': v.string(),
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
          v.array(v.picklist(['*', 'accessAssignments', 'operations', 'requests'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'delegatedAdminRelationship-id': v.string(),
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
          v.array(v.picklist(['*', 'accessAssignments', 'operations', 'requests'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipId = os
  .route({
    method: 'PATCH',
    path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}',
    tags: ['tenantRelationships.delegatedAdminRelationship'],
    summary: 'Update the navigation property delegatedAdminRelationships in tenantRelationships',
  })
  .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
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
                'accessContainer',
                'accessDetails',
                'createdDateTime',
                'lastModifiedDateTime',
                'status',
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
    .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdAccessAssignmentsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/accessAssignments/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminAccessAssignment-id': v.string(),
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
                'accessContainer',
                'accessDetails',
                'createdDateTime',
                'lastModifiedDateTime',
                'status',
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminAccessAssignment-id': v.string(),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminAccessAssignment-id': v.string(),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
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
                'createdDateTime',
                'data',
                'lastModifiedDateTime',
                'operationType',
                'status',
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

export const postTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperations =
  os
    .route({
      method: 'POST',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations',
      tags: ['tenantRelationships.delegatedAdminRelationship'],
      summary: 'Create new navigation property to operations for tenantRelationships',
      successStatus: 201,
    })
    .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdOperationsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/operations/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipOperation-id': v.string(),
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
                'createdDateTime',
                'data',
                'lastModifiedDateTime',
                'operationType',
                'status',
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipOperation-id': v.string(),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipOperation-id': v.string(),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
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
                'action',
                'action desc',
                'createdDateTime',
                'createdDateTime desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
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
            v.array(
              v.picklist(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
    .input(v.object({ 'delegatedAdminRelationship-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenantRelationshipsDelegatedAdminRelationshipsDelegatedAdminRelationshipIdRequestsCount =
  os
    .route({
      method: 'GET',
      path: '/tenantRelationships/delegatedAdminRelationships/{delegatedAdminRelationship-id}/requests/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipRequest-id': v.string(),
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
              v.picklist(['id', 'action', 'createdDateTime', 'lastModifiedDateTime', 'status']),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipRequest-id': v.string(),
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
      v.object({
        'delegatedAdminRelationship-id': v.string(),
        'delegatedAdminRelationshipRequest-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
