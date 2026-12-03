import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphDeviceSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['devices.device'],
    summary: 'List devices',
    description: 'Retrieve a list of device objects registered in the organization.',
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
                  'accountEnabled',
                  'accountEnabled desc',
                  'alternativeSecurityIds',
                  'alternativeSecurityIds desc',
                  'approximateLastSignInDateTime',
                  'approximateLastSignInDateTime desc',
                  'complianceExpirationDateTime',
                  'complianceExpirationDateTime desc',
                  'deviceId',
                  'deviceId desc',
                  'deviceMetadata',
                  'deviceMetadata desc',
                  'deviceVersion',
                  'deviceVersion desc',
                  'displayName',
                  'displayName desc',
                  'isCompliant',
                  'isCompliant desc',
                  'isManaged',
                  'isManaged desc',
                  'mdmAppId',
                  'mdmAppId desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'operatingSystem',
                  'operatingSystem desc',
                  'operatingSystemVersion',
                  'operatingSystemVersion desc',
                  'physicalIds',
                  'physicalIds desc',
                  'profileType',
                  'profileType desc',
                  'systemLabels',
                  'systemLabels desc',
                  'trustType',
                  'trustType desc',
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
                  'accountEnabled',
                  'alternativeSecurityIds',
                  'approximateLastSignInDateTime',
                  'complianceExpirationDateTime',
                  'deviceId',
                  'deviceMetadata',
                  'deviceVersion',
                  'displayName',
                  'isCompliant',
                  'isManaged',
                  'mdmAppId',
                  'onPremisesLastSyncDateTime',
                  'onPremisesSyncEnabled',
                  'operatingSystem',
                  'operatingSystemVersion',
                  'physicalIds',
                  'profileType',
                  'systemLabels',
                  'trustType',
                  'memberOf',
                  'registeredOwners',
                  'registeredUsers',
                  'transitiveMemberOf',
                  'extensions',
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
                  'memberOf',
                  'registeredOwners',
                  'registeredUsers',
                  'transitiveMemberOf',
                  'extensions',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({
    method: 'POST',
    path: '/devices',
    tags: ['devices.device'],
    summary: 'Create device',
    description: 'Create and register a new device in the organization.',
    successStatus: 201,
  })
  .input(MicrosoftGraphDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesCount = os
  .route({ method: 'GET', path: '/devices/$count', summary: 'Get the number of the resource' })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/devices/microsoft.graph.delta()',
    tags: ['devices.Functions'],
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
                  'accountEnabled',
                  'alternativeSecurityIds',
                  'approximateLastSignInDateTime',
                  'complianceExpirationDateTime',
                  'deviceId',
                  'deviceMetadata',
                  'deviceVersion',
                  'displayName',
                  'isCompliant',
                  'isManaged',
                  'mdmAppId',
                  'onPremisesLastSyncDateTime',
                  'onPremisesSyncEnabled',
                  'operatingSystem',
                  'operatingSystemVersion',
                  'physicalIds',
                  'profileType',
                  'systemLabels',
                  'trustType',
                  'memberOf',
                  'registeredOwners',
                  'registeredUsers',
                  'transitiveMemberOf',
                  'extensions',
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
                  'accountEnabled',
                  'accountEnabled desc',
                  'alternativeSecurityIds',
                  'alternativeSecurityIds desc',
                  'approximateLastSignInDateTime',
                  'approximateLastSignInDateTime desc',
                  'complianceExpirationDateTime',
                  'complianceExpirationDateTime desc',
                  'deviceId',
                  'deviceId desc',
                  'deviceMetadata',
                  'deviceMetadata desc',
                  'deviceVersion',
                  'deviceVersion desc',
                  'displayName',
                  'displayName desc',
                  'isCompliant',
                  'isCompliant desc',
                  'isManaged',
                  'isManaged desc',
                  'mdmAppId',
                  'mdmAppId desc',
                  'onPremisesLastSyncDateTime',
                  'onPremisesLastSyncDateTime desc',
                  'onPremisesSyncEnabled',
                  'onPremisesSyncEnabled desc',
                  'operatingSystem',
                  'operatingSystem desc',
                  'operatingSystemVersion',
                  'operatingSystemVersion desc',
                  'physicalIds',
                  'physicalIds desc',
                  'profileType',
                  'profileType desc',
                  'systemLabels',
                  'systemLabels desc',
                  'trustType',
                  'trustType desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/devices/microsoft.graph.getAvailableExtensionProperties',
    tags: ['devices.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(
    z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/devices/microsoft.graph.getByIds',
    tags: ['devices.Actions'],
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

export const postDevicesMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/devices/microsoft.graph.validateProperties',
    tags: ['devices.Actions'],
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

export const getDevicesDeviceId = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}',
    tags: ['devices.device'],
    summary: 'Get device',
    description: 'Get the properties and relationships of a device object.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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
                  'accountEnabled',
                  'alternativeSecurityIds',
                  'approximateLastSignInDateTime',
                  'complianceExpirationDateTime',
                  'deviceId',
                  'deviceMetadata',
                  'deviceVersion',
                  'displayName',
                  'isCompliant',
                  'isManaged',
                  'mdmAppId',
                  'onPremisesLastSyncDateTime',
                  'onPremisesSyncEnabled',
                  'operatingSystem',
                  'operatingSystemVersion',
                  'physicalIds',
                  'profileType',
                  'systemLabels',
                  'trustType',
                  'memberOf',
                  'registeredOwners',
                  'registeredUsers',
                  'transitiveMemberOf',
                  'extensions',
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
                  'memberOf',
                  'registeredOwners',
                  'registeredUsers',
                  'transitiveMemberOf',
                  'extensions',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesDeviceId = os
  .route({
    method: 'DELETE',
    path: '/devices/{device-id}',
    tags: ['devices.device'],
    summary: 'Delete device',
    description: 'Delete a registered device.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'device-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDevicesDeviceId = os
  .route({
    method: 'PATCH',
    path: '/devices/{device-id}',
    tags: ['devices.device'],
    summary: 'Update device',
    description:
      'Update the properties of a registered device. Only certain properties of a device can be updated through approved Mobile Device Managment (MDM) apps.',
  })
  .input(z.object({ 'device-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdExtensions = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/extensions',
    tags: ['devices.extension'],
    summary: 'Get extensions from devices',
    description: 'The collection of open extensions defined for the device. Read-only. Nullable.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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
            z.array(z.enum(['id', 'id desc'])).refine((val) => new Set(val).size === val.length),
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
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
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

export const postDevicesDeviceIdExtensions = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/extensions',
    tags: ['devices.extension'],
    summary: 'Create new navigation property to extensions for devices',
    successStatus: 201,
  })
  .input(z.object({ 'device-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdExtensionsCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/extensions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdExtensionsExtensionId = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/extensions/{extension-id}',
    tags: ['devices.extension'],
    summary: 'Get extensions from devices',
    description: 'The collection of open extensions defined for the device. Read-only. Nullable.',
  })
  .input(
    z.object({
      'device-id': z.string(),
      'extension-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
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

export const deleteDevicesDeviceIdExtensionsExtensionId = os
  .route({
    method: 'DELETE',
    path: '/devices/{device-id}/extensions/{extension-id}',
    tags: ['devices.extension'],
    summary: 'Delete navigation property extensions for devices',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'device-id': z.string(), 'extension-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDevicesDeviceIdExtensionsExtensionId = os
  .route({
    method: 'PATCH',
    path: '/devices/{device-id}/extensions/{extension-id}',
    tags: ['devices.extension'],
    summary: 'Update the navigation property extensions in devices',
  })
  .input(z.object({ 'device-id': z.string(), 'extension-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOf = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf',
    tags: ['devices.directoryObject'],
    summary: 'Get memberOf from devices',
    description:
      'Groups and administrative units that this device is a member of. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}',
    tags: ['devices.directoryObject'],
    summary: 'Get memberOf from devices',
    description:
      'Groups and administrative units that this device is a member of. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdMemberOfDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/memberOf/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const postDevicesDeviceIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/microsoft.graph.checkMemberGroups',
    tags: ['devices.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(z.object({ 'device-id': z.string(), groupIds: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/microsoft.graph.checkMemberObjects',
    tags: ['devices.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(z.object({ 'device-id': z.string(), ids: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/microsoft.graph.getMemberGroups',
    tags: ['devices.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    z.object({
      'device-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/microsoft.graph.getMemberObjects',
    tags: ['devices.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    z.object({
      'device-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/microsoft.graph.restore',
    tags: ['devices.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(z.object({ 'device-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwners = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners',
    tags: ['devices.directoryObject'],
    summary: 'Get registeredOwners from devices',
    description:
      'The user that cloud joined the device or registered their personal device. The registered owner is set at the time of registration. Currently, there can be only one owner. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersRef = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/$ref',
    tags: ['devices.directoryObject'],
    summary: 'Get ref of registeredOwners from devices',
    description:
      'The user that cloud joined the device or registered their personal device. The registered owner is set at the time of registration. Currently, there can be only one owner. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesDeviceIdRegisteredOwnersRef = os
  .route({
    method: 'POST',
    path: '/devices/{device-id}/registeredOwners/$ref',
    tags: ['devices.directoryObject'],
    summary: 'Create new navigation property ref to registeredOwners for devices',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'device-id': z.string(), '@odata.id': z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphAppRoleAssignmentCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.appRoleAssignment/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary:
      'Get the items of type microsoft.graph.endpoint in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphEndpointCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.endpoint/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesDeviceIdRegisteredOwnersDirectoryObjectIdRef = os
  .route({
    method: 'DELETE',
    path: '/devices/{device-id}/registeredOwners/{directoryObject-id}/$ref',
    tags: ['devices.directoryObject'],
    summary: 'Delete ref of navigation property registeredOwners for devices',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      'device-id': z.string(),
      'directoryObject-id': z.string(),
      '@id': z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/{directoryObject-id}/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/{directoryObject-id}/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.endpoint',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/{directoryObject-id}/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredOwnersDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredOwners/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsers = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers',
    tags: ['devices.directoryObject'],
    summary: 'Get registeredUsers from devices',
    description:
      'Collection of registered users of the device. For cloud joined devices and registered personal devices, registered users are set to the same value as registered owners at the time of registration. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the items of type microsoft.graph.appRoleAssignment in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphAppRoleAssignmentCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.appRoleAssignment/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary:
      'Get the items of type microsoft.graph.endpoint in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphEndpointCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.endpoint/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdRegisteredUsersDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/{directoryObject-id}',
    tags: ['devices.directoryObject'],
    summary: 'Get registeredUsers from devices',
    description:
      'Collection of registered users of the device. For cloud joined devices and registered personal devices, registered users are set to the same value as registered owners at the time of registration. Read-only. Nullable. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphAppRoleAssignment = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/{directoryObject-id}/microsoft.graph.appRoleAssignment',
    tags: ['directoryObject.appRoleAssignment'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.appRoleAssignment',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphEndpoint = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/{directoryObject-id}/microsoft.graph.endpoint',
    tags: ['directoryObject.endpoint'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.endpoint',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/{directoryObject-id}/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdRegisteredUsersDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/registeredUsers/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOf = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf',
    tags: ['devices.directoryObject'],
    summary: 'Get transitiveMemberOf from devices',
    description:
      'Groups and administrative units that the device is a member of. This operation is transitive. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary:
      'Get the items of type microsoft.graph.application in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphApplicationCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.application/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary:
      'Get the items of type microsoft.graph.device in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphDeviceCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.device/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary:
      'Get the items of type microsoft.graph.group in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphGroupCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.group/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary:
      'Get the items of type microsoft.graph.orgContact in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphOrgContactCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.orgContact/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipal = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.servicePrincipal',
    tags: ['directoryObject.servicePrincipal'],
    summary:
      'Get the items of type microsoft.graph.servicePrincipal in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphServicePrincipalCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.servicePrincipal/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary:
      'Get the items of type microsoft.graph.user in the microsoft.graph.directoryObject collection',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfMicrosoftGraphUserCount = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/microsoft.graph.user/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'device-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectId = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}',
    tags: ['devices.directoryObject'],
    summary: 'Get transitiveMemberOf from devices',
    description:
      'Groups and administrative units that the device is a member of. This operation is transitive. Supports $expand.',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphApplication = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.application',
    tags: ['directoryObject.application'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.application',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphDevice = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.device',
    tags: ['directoryObject.device'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.device',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphGroup = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.group',
    tags: ['directoryObject.group'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.group',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphOrgContact = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.orgContact',
    tags: ['directoryObject.orgContact'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.orgContact',
  })
  .input(
    z.object({
      'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphServicePrincipal =
  os
    .route({
      method: 'GET',
      path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.servicePrincipal',
      tags: ['directoryObject.servicePrincipal'],
      summary:
        'Get the item of type microsoft.graph.directoryObject as microsoft.graph.servicePrincipal',
    })
    .input(
      z.object({
        'device-id': z.string(),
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

export const getDevicesDeviceIdTransitiveMemberOfDirectoryObjectIdMicrosoftGraphUser = os
  .route({
    method: 'GET',
    path: '/devices/{device-id}/transitiveMemberOf/{directoryObject-id}/microsoft.graph.user',
    tags: ['directoryObject.user'],
    summary: 'Get the item of type microsoft.graph.directoryObject as microsoft.graph.user',
  })
  .input(
    z.object({
      'device-id': z.string(),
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
