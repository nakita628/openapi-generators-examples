import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphOrgContactSchema } from '../components'

export const getContacts = os
  .route({
    method: 'GET',
    path: '/contacts',
    tags: ['contacts.orgContact'],
    summary: 'List orgContacts',
    description: 'Get the list of organizational contacts for this organization.',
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
                  'deletedDateTime',
                  'deletedDateTime desc',
                  'addresses',
                  'addresses desc',
                  'companyName',
                  'companyName desc',
                  'department',
                  'department desc',
                  'displayName',
                  'displayName desc',
                  'givenName',
                  'givenName desc',
                  'jobTitle',
                  'jobTitle desc',
                  'mail',
                  'mail desc',
                  'mailNickname',
                  'mailNickname desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'phones',
                  'phones desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'surname',
                  'surname desc',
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
                  'deletedDateTime',
                  'addresses',
                  'companyName',
                  'department',
                  'displayName',
                  'givenName',
                  'jobTitle',
                  'mail',
                  'mailNickname',
                  'onPremisesLastSyncDateTime',
                  'onPremisesProvisioningErrors',
                  'onPremisesSyncEnabled',
                  'phones',
                  'proxyAddresses',
                  'surname',
                  'directReports',
                  'manager',
                  'memberOf',
                  'transitiveMemberOf',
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
              .array(z.enum(['*', 'directReports', 'manager', 'memberOf', 'transitiveMemberOf']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/contacts',
    tags: ['contacts.orgContact'],
    summary: 'Add new entity to contacts',
    successStatus: 201,
  })
  .input(MicrosoftGraphOrgContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsCount = os
  .route({ method: 'GET', path: '/contacts/$count', summary: 'Get the number of the resource' })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/contacts/microsoft.graph.delta()',
    tags: ['contacts.Functions'],
    summary: 'Invoke function delta',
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
                  'deletedDateTime',
                  'addresses',
                  'companyName',
                  'department',
                  'displayName',
                  'givenName',
                  'jobTitle',
                  'mail',
                  'mailNickname',
                  'onPremisesLastSyncDateTime',
                  'onPremisesProvisioningErrors',
                  'onPremisesSyncEnabled',
                  'phones',
                  'proxyAddresses',
                  'surname',
                  'directReports',
                  'manager',
                  'memberOf',
                  'transitiveMemberOf',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
                  'deletedDateTime',
                  'deletedDateTime desc',
                  'addresses',
                  'addresses desc',
                  'companyName',
                  'companyName desc',
                  'department',
                  'department desc',
                  'displayName',
                  'displayName desc',
                  'givenName',
                  'givenName desc',
                  'jobTitle',
                  'jobTitle desc',
                  'mail',
                  'mail desc',
                  'mailNickname',
                  'mailNickname desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesProvisioningErrors',
                  'onPremisesProvisioningErrors desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'phones',
                  'phones desc',
                  'proxyAddresses',
                  'proxyAddresses desc',
                  'surname',
                  'surname desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/contacts/microsoft.graph.getAvailableExtensionProperties',
    tags: ['contacts.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(
    z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/contacts/microsoft.graph.getByIds',
    tags: ['contacts.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(
    z.object({
      ids: z.array(z.string()).exactOptional(),
      types: z.array(z.string().nullable()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/contacts/microsoft.graph.validateProperties',
    tags: ['contacts.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      displayName: z.string().nullable().exactOptional(),
      entityType: z.string().nullable().exactOptional(),
      mailNickname: z.string().nullable().exactOptional(),
      onBehalfOfUserId: z
        .uuid()
        .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .nullable()
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactId = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}',
    tags: ['contacts.orgContact'],
    summary: 'Get orgContact',
    description: 'Get the properties and relationships of an organizational contact.',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
                  'deletedDateTime',
                  'addresses',
                  'companyName',
                  'department',
                  'displayName',
                  'givenName',
                  'jobTitle',
                  'mail',
                  'mailNickname',
                  'onPremisesLastSyncDateTime',
                  'onPremisesProvisioningErrors',
                  'onPremisesSyncEnabled',
                  'phones',
                  'proxyAddresses',
                  'surname',
                  'directReports',
                  'manager',
                  'memberOf',
                  'transitiveMemberOf',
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
              .array(z.enum(['*', 'directReports', 'manager', 'memberOf', 'transitiveMemberOf']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsOrgContactId = os
  .route({
    method: 'DELETE',
    path: '/contacts/{orgContact-id}',
    tags: ['contacts.orgContact'],
    summary: 'Delete entity from contacts',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'orgContact-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactsOrgContactId = os
  .route({
    method: 'PATCH',
    path: '/contacts/{orgContact-id}',
    tags: ['contacts.orgContact'],
    summary: 'Update entity in contacts',
  })
  .input(z.object({ 'orgContact-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdDirectReports = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports',
    tags: ['contacts.directoryObject'],
    summary: 'Get directReports from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdDirectReportsCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdDirectReportsMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdDirectReportsMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdDirectReportsMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdDirectReportsDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/{directoryObject-id}',
    tags: ['contacts.directoryObject'],
    summary: 'Get directReports from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/{directoryObject-id}/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdDirectReportsDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/directReports/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdManager = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/manager',
    tags: ['contacts.directoryObject'],
    summary: 'Get manager',
    description: "Get this organizational contact's manager.",
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOf = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf',
    tags: ['contacts.directoryObject'],
    summary: 'Get memberOf from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}',
    tags: ['contacts.directoryObject'],
    summary: 'Get memberOf from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdMemberOfDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/memberOf/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const postContactsOrgContactIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/contacts/{orgContact-id}/microsoft.graph.checkMemberGroups',
    tags: ['contacts.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(z.object({ 'orgContact-id': z.string(), groupIds: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsOrgContactIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/contacts/{orgContact-id}/microsoft.graph.checkMemberObjects',
    tags: ['contacts.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(z.object({ 'orgContact-id': z.string(), ids: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsOrgContactIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/contacts/{orgContact-id}/microsoft.graph.getMemberGroups',
    tags: ['contacts.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsOrgContactIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/contacts/{orgContact-id}/microsoft.graph.getMemberObjects',
    tags: ['contacts.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsOrgContactIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/contacts/{orgContact-id}/microsoft.graph.restore',
    tags: ['contacts.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(z.object({ 'orgContact-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOf = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf',
    tags: ['contacts.directoryObject'],
    summary: 'Get transitiveMemberOf from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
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
              .array(z.enum(['id', 'id desc', 'deletedDateTime', 'deletedDateTime desc']))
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}',
    tags: ['contacts.directoryObject'],
    summary: 'Get transitiveMemberOf from contacts',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication =
  os
    .route({
      method: 'GET',
      path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.application',
      tags: ['directoryObject.application'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
    })
    .input(
      z.object({
        'orgContact-id': z.string(),
        'directoryObject-id': z.string(),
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
                .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      z.object({
        'orgContact-id': z.string(),
        'directoryObject-id': z.string(),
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
                .array(z.enum(['id', 'deletedDateTime']))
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

export const getContactsOrgContactIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/contacts/{orgContact-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'orgContact-id': z.string(),
      'directoryObject-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime']))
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
