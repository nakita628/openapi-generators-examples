import { os } from '@orpc/server'
import * as v from 'valibot'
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
              'contractType',
              'customerId',
              'defaultDomainName',
              'displayName',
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
  .input(v.object({ isSyncedFromOnPremises: v.optional(v.nullable(v.boolean()), false) }))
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
  .input(v.partial(v.object({ ids: v.array(v.string()), types: v.array(v.nullable(v.string())) })))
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

export const getContractsContractId = os
  .route({
    method: 'GET',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Get Contract',
    description: 'Retrieve the properties and relationships of contract object.',
  })
  .input(
    v.object({
      'contract-id': v.string(),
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
              'contractType',
              'customerId',
              'defaultDomainName',
              'displayName',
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

export const deleteContractsContractId = os
  .route({
    method: 'DELETE',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Delete entity from contracts',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'contract-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContractsContractId = os
  .route({
    method: 'PATCH',
    path: '/contracts/{contract-id}',
    tags: ['contracts.contract'],
    summary: 'Update entity in contracts',
  })
  .input(v.object({ 'contract-id': v.string() }))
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
  .input(v.object({ 'contract-id': v.string(), groupIds: v.optional(v.array(v.string())) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContractsContractIdMicrosoftGraphCheckMemberObjects = os
  .route({
    method: 'POST',
    path: '/contracts/{contract-id}/microsoft.graph.checkMemberObjects',
    tags: ['contracts.Actions'],
    summary: 'Invoke action checkMemberObjects',
    successStatus: 201,
  })
  .input(v.object({ 'contract-id': v.string(), ids: v.optional(v.array(v.string())) }))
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
    v.object({
      'contract-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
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
    v.object({
      'contract-id': v.string(),
      securityEnabledOnly: v.optional(v.optional(v.nullable(v.boolean()), false)),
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
  .input(v.object({ 'contract-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
