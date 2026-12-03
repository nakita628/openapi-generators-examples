import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphResourceSpecificPermissionGrantSchema } from '../components'

export const getPermissionGrants = os
  .route({
    method: 'GET',
    path: '/permissionGrants',
    tags: ['permissionGrants.resourceSpecificPermissionGrant'],
    summary: 'Get entities from permissionGrants',
  })
  .input(
    v.object({
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
              'deletedDateTime',
              'deletedDateTime desc',
              'clientAppId',
              'clientAppId desc',
              'clientId',
              'clientId desc',
              'permission',
              'permission desc',
              'permissionType',
              'permissionType desc',
              'resourceAppId',
              'resourceAppId desc',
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
              'deletedDateTime',
              'clientAppId',
              'clientId',
              'permission',
              'permissionType',
              'resourceAppId',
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

export const postPermissionGrants = os
  .route({
    method: 'POST',
    path: '/permissionGrants',
    tags: ['permissionGrants.resourceSpecificPermissionGrant'],
    summary: 'Add new entity to permissionGrants',
    successStatus: 201,
  })
  .input(MicrosoftGraphResourceSpecificPermissionGrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/permissionGrants/microsoft.graph.getAvailableExtensionProperties',
    tags: ['permissionGrants.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/permissionGrants/microsoft.graph.getByIds',
    tags: ['permissionGrants.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/permissionGrants/microsoft.graph.validateProperties',
    tags: ['permissionGrants.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        displayName: v.nullable(v.string()),
        entityType: v.nullable(v.string()),
        mailNickname: v.nullable(v.string()),
        onBehalfOfUserId: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPermissionGrantsResourceSpecificPermissionGrantId = os
  .route({
    method: 'GET',
    path: '/permissionGrants/{resourceSpecificPermissionGrant-id}',
    tags: ['permissionGrants.resourceSpecificPermissionGrant'],
    summary: 'Get entity from permissionGrants by key',
  })
  .input(
    v.object({
      'resourceSpecificPermissionGrant-id': v.string(),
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
              'deletedDateTime',
              'clientAppId',
              'clientId',
              'permission',
              'permissionType',
              'resourceAppId',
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

export const deletePermissionGrantsResourceSpecificPermissionGrantId = os
  .route({
    method: 'DELETE',
    path: '/permissionGrants/{resourceSpecificPermissionGrant-id}',
    tags: ['permissionGrants.resourceSpecificPermissionGrant'],
    summary: 'Delete entity from permissionGrants',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'resourceSpecificPermissionGrant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPermissionGrantsResourceSpecificPermissionGrantId = os
  .route({
    method: 'PATCH',
    path: '/permissionGrants/{resourceSpecificPermissionGrant-id}',
    tags: ['permissionGrants.resourceSpecificPermissionGrant'],
    summary: 'Update entity in permissionGrants',
  })
  .input(v.object({ 'resourceSpecificPermissionGrant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberGroups =
  os
    .route({
      method: 'POST',
      path: '/permissionGrants/{resourceSpecificPermissionGrant-id}/microsoft.graph.checkMemberGroups',
      tags: ['permissionGrants.Actions'],
      summary: 'Invoke action checkMemberGroups',
      description:
        'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
      successStatus: 201,
    })
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        groupIds: v.optional(v.array(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphCheckMemberObjects =
  os
    .route({
      method: 'POST',
      path: '/permissionGrants/{resourceSpecificPermissionGrant-id}/microsoft.graph.checkMemberObjects',
      tags: ['permissionGrants.Actions'],
      summary: 'Invoke action checkMemberObjects',
      successStatus: 201,
    })
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        ids: v.optional(v.array(v.string())),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/permissionGrants/{resourceSpecificPermissionGrant-id}/microsoft.graph.getMemberGroups',
    tags: ['permissionGrants.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    v.object({
      'resourceSpecificPermissionGrant-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphGetMemberObjects =
  os
    .route({
      method: 'POST',
      path: '/permissionGrants/{resourceSpecificPermissionGrant-id}/microsoft.graph.getMemberObjects',
      tags: ['permissionGrants.Actions'],
      summary: 'Invoke action getMemberObjects',
      description:
        'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
      successStatus: 201,
    })
    .input(
      v.object({
        'resourceSpecificPermissionGrant-id': v.string(),
        securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissionGrantsResourceSpecificPermissionGrantIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/permissionGrants/{resourceSpecificPermissionGrant-id}/microsoft.graph.restore',
    tags: ['permissionGrants.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(v.object({ 'resourceSpecificPermissionGrant-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
