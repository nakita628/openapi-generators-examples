import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphContractSchema } from '../components'

export const getContracts = os
  .route({
    method: 'GET',
    path: '/contracts',
    tags: ['contracts.contract'],
    summary: 'List contracts',
    description: 'Retrieve a list of contract objects associated to a partner tenant.',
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
                  'contractType',
                  'contractType desc',
                  'customerId',
                  'customerId desc',
                  'defaultDomainName',
                  'defaultDomainName desc',
                  'displayName',
                  'displayName desc',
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
                  'contractType',
                  'customerId',
                  'defaultDomainName',
                  'displayName',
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

export const postContracts = os
  .route({
    method: 'POST',
    path: '/contracts',
    tags: ['contracts.contract'],
    summary: 'Add new entity to contracts',
    successStatus: 201,
  })
  .input(MicrosoftGraphContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContractsCount = os
  .route({ method: 'GET', path: '/contracts/$count', summary: 'Get the number of the resource' })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsMicrosoftGraphGetAvailableExtensionProperties = os
  .route({
    method: 'POST',
    path: '/contracts/microsoft.graph.getAvailableExtensionProperties',
    tags: ['contracts.Actions'],
    summary: 'Invoke action getAvailableExtensionProperties',
    description:
      'Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization',
    successStatus: 201,
  })
  .input(
    z.object({ isSyncedFromOnPremises: z.boolean().nullable().default(false).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsMicrosoftGraphGetByIds = os
  .route({
    method: 'POST',
    path: '/contracts/microsoft.graph.getByIds',
    tags: ['contracts.Actions'],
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

export const postContractsMicrosoftGraphValidateProperties = os
  .route({
    method: 'POST',
    path: '/contracts/microsoft.graph.validateProperties',
    tags: ['contracts.Actions'],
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

export const getContractsContractId = os
  .route({
    method: 'GET',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Get Contract',
    description: 'Retrieve the properties and relationships of contract object.',
  })
  .input(
    z.object({
      'contract-id': z.string(),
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
                  'contractType',
                  'customerId',
                  'defaultDomainName',
                  'displayName',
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

export const deleteContractsContractId = os
  .route({
    method: 'DELETE',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Delete entity from contracts',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'contract-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContractsContractId = os
  .route({
    method: 'PATCH',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Update entity in contracts',
  })
  .input(z.object({ 'contract-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphCheckMemberGroups = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.checkMemberGroups',
    tags: ['contracts.Actions'],
    summary: 'Invoke action checkMemberGroups',
    description:
      'Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.',
    successStatus: 201,
  })
  .input(z.object({ 'contract-id': z.string(), groupIds: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.checkMemberObjects',
    tags: ['contracts.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(z.object({ 'contract-id': z.string(), ids: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphGetMemberGroups = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.getMemberGroups',
    tags: ['contracts.Actions'],
    summary: 'Invoke action getMemberGroups',
    description:
      'Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.',
    successStatus: 201,
  })
  .input(
    z.object({
      'contract-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphGetMemberObjects = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.getMemberObjects',
    tags: ['contracts.Actions'],
    summary: 'Invoke action getMemberObjects',
    description:
      'Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.',
    successStatus: 201,
  })
  .input(
    z.object({
      'contract-id': z.string(),
      securityEnabledOnly: z.boolean().nullable().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphRestore = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.restore',
    tags: ['contracts.Actions'],
    summary: 'Invoke action restore',
    description:
      'Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.',
    successStatus: 201,
  })
  .input(z.object({ 'contract-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
