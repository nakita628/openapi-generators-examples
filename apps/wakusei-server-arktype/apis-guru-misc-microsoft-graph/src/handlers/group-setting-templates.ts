import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphGroupSettingTemplateSchema } from '../components'

export const getGroupSettingTemplates = os
  .route({
    method: 'GET',
    path: '/groupSettingTemplates',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'List groupSettingTemplates',
    description:
      'Group setting templates represents a set of templates from which group settings may be created and used within a tenant. This operation retrieves the list of available groupSettingTemplates objects.',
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
            "'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'values' | 'values desc'",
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
          type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'values'")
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

export const postGroupSettingTemplates = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Add new entity to groupSettingTemplates',
    successStatus: 201,
  })
  .input(MicrosoftGraphGroupSettingTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupSettingTemplatesCount = os
  .route({
    method: 'GET',
    path: '/groupSettingTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/microsoft.graph.getAvailableExtensionProperties',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/microsoft.graph.getByIds',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action getByIds',
    description:
      'Return the directory objects specified in a list of IDs. Some common uses for this function are to:',
    successStatus: 201,
  })
  .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/microsoft.graph.validateProperties',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action validateProperties',
    description:
      "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'displayName?': 'string | null',
      'entityType?': 'string | null',
      'mailNickname?': 'string | null',
      'onBehalfOfUserId?': type(
        type('string.uuid').and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      ).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupSettingTemplatesGroupSettingTemplateId = os
  .route({
    method: 'GET',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Get a group setting template',
    description:
      'A group setting template represents a template of settings from which settings may be created within a tenant. This operation allows retrieval of the properties of the groupSettingTemplate object, including the available settings and their defaults.',
  })
  .input(
    type({
      'groupSettingTemplate-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'deletedDateTime' | 'description' | 'displayName' | 'values'")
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

export const deleteGroupSettingTemplatesGroupSettingTemplateId = os
  .route({
    method: 'DELETE',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Delete entity from groupSettingTemplates',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'groupSettingTemplate-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupSettingTemplatesGroupSettingTemplateId = os
  .route({
    method: 'PATCH',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Update entity in groupSettingTemplates',
  })
  .input(type({ 'groupSettingTemplate-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.checkMemberGroups',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(type({ 'groupSettingTemplate-id': type('string'), 'groupIds?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.checkMemberObjects',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(type({ 'groupSettingTemplate-id': type('string'), 'ids?': type('string[]') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.getMemberGroups',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    type({
      'groupSettingTemplate-id': type('string'),
      'securityEnabledOnly?': type('boolean | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.getMemberObjects',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    type({
      'groupSettingTemplate-id': type('string'),
      'securityEnabledOnly?': type('boolean | null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.restore',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(type({ 'groupSettingTemplate-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
