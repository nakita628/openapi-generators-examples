import { os } from '@orpc/server'
import * as z from 'zod'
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
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'values',
                  'values desc',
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
              .array(z.enum(['id', 'deletedDateTime', 'description', 'displayName', 'values']))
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
  .input(
    z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
  )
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
  .input(
    z.object({
      ids: z.array(z.string()).exactOptional(),
      types: z.array(z.string().nullable()).exactOptional(),
    }),
  )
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
    z.object({
      'groupSettingTemplate-id': z.string(),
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
              .array(z.enum(['id', 'deletedDateTime', 'description', 'displayName', 'values']))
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

export const deleteGroupSettingTemplatesGroupSettingTemplateId = os
  .route({
    method: 'DELETE',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Delete entity from groupSettingTemplates',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'groupSettingTemplate-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupSettingTemplatesGroupSettingTemplateId = os
  .route({
    method: 'PATCH',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}',
    tags: ['groupSettingTemplates.groupSettingTemplate'],
    summary: 'Update entity in groupSettingTemplates',
  })
  .input(z.object({ 'groupSettingTemplate-id': z.string() }))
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
  .input(
    z.object({
      'groupSettingTemplate-id': z.string(),
      groupIds: z.array(z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettingTemplatesGroupSettingTemplateIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/groupSettingTemplates/{groupSettingTemplate-id}/microsoft.graph.checkMemberObjects',
    tags: ['groupSettingTemplates.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(
    z.object({ 'groupSettingTemplate-id': z.string(), ids: z.array(z.string()).exactOptional() }),
  )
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
    z.object({
      'groupSettingTemplate-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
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
    z.object({
      'groupSettingTemplate-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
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
  .input(z.object({ 'groupSettingTemplate-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
