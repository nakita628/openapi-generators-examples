import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  MemberRoleSchema,
  MemberSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInviteCreateRequestSchema,
  OrganizationMembersResponseSchema,
  OrganizationSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointsResponseSchema,
} from '../components'

export const getOrganizationsOrgId = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}',
    tags: ['Organizations'],
    summary: 'Get organization details',
    description: 'Retrieves information about the specified organization.\n',
    successDescription: 'Returned information about the organization',
  })
  .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdApiKeys = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/api_keys',
    tags: ['Organizations'],
    summary: 'Get a list of organization API keys',
    description:
      'Retrieves the API keys for the specified organization.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Returned the API keys for the specified organization',
  })
  .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
  .output(
    v.pipe(
      v.array(OrgApiKeysListResponseItemSchema),
      v.metadata({
        examples: [
          [
            {
              id: 165432,
              name: 'orgkey_1',
              created_at: '2022-11-15T20:13:35Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:22:51Z',
              last_used_from_addr: '192.0.2.255',
            },
            {
              id: 165433,
              name: 'orgkey_2',
              created_at: '2022-11-15T20:12:36Z',
              created_by: {
                id: '629982cc-de05-43db-ae16-28f2399c4910',
                name: 'John Smith',
                image: 'http://link.to.image',
              },
              last_used_at: '2022-11-15T20:15:04Z',
              last_used_from_addr: '192.0.2.255',
            },
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrgIdApiKeys = os
  .route({
    method: 'POST',
    path: '/organizations/{org_id}/api_keys',
    tags: ['Organizations'],
    summary: 'Create an organization API key',
    description:
      'Creates an API key for the specified organization.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Created an organization API key',
  })
  .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
  .output(OrgApiKeyCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrgIdApiKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{org_id}/api_keys/{key_id}',
    tags: ['Organizations'],
    summary: 'Revoke an organization API key',
    description:
      'Revokes the specified organization API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for an organization.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
    successDescription: 'Revoked the specified organization API key',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      key_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OrgApiKeyRevokeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdMembers = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/members',
    tags: ['Organizations'],
    summary: 'Get organization members details',
    description: 'Retrieves information about the specified organization members.\n',
    successDescription: 'Returned information about organization members',
  })
  .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
  .output(OrganizationMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdMembersMemberId = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/members/{member_id}',
    tags: ['Organizations'],
    summary: 'Get organization member details',
    description: 'Retrieves information about the specified organization member.\n',
    successDescription: 'Returned information about the organization member',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      member_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrgIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{org_id}/members/{member_id}',
    tags: ['Organizations'],
    summary: 'Remove member from the organization',
    description:
      'Remove member from the organization.\nOnly an admin of the organization can perform this action.\nIf another admin is being removed, it will not be allows in case it is the only admin left in the organization.\n',
    successDescription: 'Removed organization member',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      member_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EmptyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrgIdMembersMemberId = os
  .route({
    method: 'PATCH',
    path: '/organizations/{org_id}/members/{member_id}',
    tags: ['Organizations'],
    summary: 'Update the role for an organization member',
    description: 'Only an admin can perform this action.\n',
    successDescription: 'The updated organization member',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      member_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      role: MemberRoleSchema,
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdInvitations = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/invitations',
    tags: ['Organizations'],
    summary: 'Get organization invitation details',
    description:
      'Retrieves information about extended invitations for the specified organization\n',
    successDescription: 'Returned information about the organization invitations',
  })
  .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
  .output(OrganizationInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrgIdInvitations = os
  .route({
    method: 'POST',
    path: '/organizations/{org_id}/invitations',
    tags: ['Organizations'],
    summary: 'Create organization invitations',
    description:
      "Creates invitations for a specific organization.\nIf the invited user has an existing account, they automatically join as a member.\nIf they don't yet have an account, they are invited to create one, after which they become a member.\nEach invited user receives an email notification.\n",
    successDescription: 'The created organization invitation',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      invitations: v.array(OrganizationInviteCreateRequestSchema),
    }),
  )
  .output(OrganizationInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints',
    tags: ['Organizations'],
    summary: 'Get the list of VPC endpoints',
    description:
      'Retrieves the list of VPC endpoints for the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
    successDescription: 'The list of configured VPC endpoint IDs for the specified organization',
  })
  .input(
    v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), region_id: v.string() }),
  )
  .output(VPCEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    tags: ['Organizations'],
    summary: 'Retrieve the state of a VPC endpoint configuration',
    description:
      'Retrieves detailed information about the VPC endpoint.\nThis endpoint is under active development and its semantics may change in the future.\n',
    successDescription: 'The detailed state of the VPC endpoint',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
    }),
  )
  .output(VPCEndpointDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId = os
  .route({
    method: 'POST',
    path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    tags: ['Organizations'],
    summary: 'Assign or update a VPC endpoint',
    description:
      'Assigns the specified VPC endpoint to the specified organization\nor updates the existing assignment.\nThis endpoint is under active development and its semantics may change in the future.\n',
    successDescription: 'Assigned the specified VPC endpoint to the specified organization',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
      label: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
    tags: ['Organizations'],
    summary: 'Delete a VPC endpoint',
    description:
      'Deletes the specified VPC endpoint from the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
    successDescription: 'Deleted the specified VPC endpoint from the specified organization',
  })
  .input(
    v.object({
      org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      region_id: v.string(),
      vpc_endpoint_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
