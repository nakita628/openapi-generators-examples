import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AdminSchema,
  EmptySchema,
  ListAccountsResponseSchema,
  ListInvitationsResponseSchema,
  ListLocationAdminsResponseSchema,
  OrganizationInfoSchema,
} from '../components'

export const getV1Accounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts',
    tags: ['accounts'],
    description:
      'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      parentAccount: z.string().exactOptional(),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Accounts = os
  .route({
    method: 'POST',
    path: '/v1/accounts',
    tags: ['accounts'],
    description:
      'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      accountName: z
        .string()
        .meta({
          description:
            'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
        })
        .exactOptional(),
      accountNumber: z
        .string()
        .meta({
          description: 'Output only. Account reference number if provisioned.',
          readOnly: true,
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'Immutable. The resource name, in the format `accounts/{account_id}`.',
        })
        .exactOptional(),
      organizationInfo: OrganizationInfoSchema.exactOptional(),
      permissionLevel: z
        .enum(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL'])
        .meta({
          description: 'Output only. Specifies the permission level the user has for this account.',
          readOnly: true,
        })
        .exactOptional(),
      primaryOwner: z
        .string()
        .meta({
          description:
            'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
        })
        .exactOptional(),
      role: z
        .enum(['ACCOUNT_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
        .meta({
          description: 'Output only. Specifies the AccountRole of this account.',
          readOnly: true,
        })
        .exactOptional(),
      type: z
        .enum([
          'ACCOUNT_TYPE_UNSPECIFIED',
          'PERSONAL',
          'LOCATION_GROUP',
          'USER_GROUP',
          'ORGANIZATION',
        ])
        .meta({
          description:
            'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
        })
        .exactOptional(),
      verificationState: z
        .enum([
          'VERIFICATION_STATE_UNSPECIFIED',
          'VERIFIED',
          'UNVERIFIED',
          'VERIFICATION_REQUESTED',
        ])
        .meta({
          description:
            'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
          readOnly: true,
        })
        .exactOptional(),
      vettedState: z
        .enum(['VETTED_STATE_UNSPECIFIED', 'NOT_VETTED', 'VETTED', 'INVALID'])
        .meta({
          description:
            'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['accounts'],
    description:
      'Gets the specified account. Returns `NOT_FOUND` if the account does not exist or if the caller does not have access rights to it.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['locations'],
    description: 'Removes the specified admin as a manager of the specified location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['locations'],
    description:
      'Updates the Admin for the specified location. Only the AdminRole of the Admin can be updated.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      validateOnly: z.stringbool().exactOptional(),
      account: z
        .string()
        .meta({
          description:
            'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
        })
        .exactOptional(),
      admin: z
        .string()
        .meta({
          description:
            "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
        })
        .exactOptional(),
      pendingInvitation: z
        .boolean()
        .meta({
          description:
            'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
          readOnly: true,
        })
        .exactOptional(),
      role: z
        .enum(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
        .meta({
          description:
            'Required. Specifies the role that this admin uses with the specified Account or Location.',
        })
        .exactOptional(),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameAccept = os
  .route({
    method: 'POST',
    path: '/v1/{name}:accept',
    tags: ['accounts'],
    description: 'Accepts the specified invitation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameDecline = os
  .route({
    method: 'POST',
    path: '/v1/{name}:decline',
    tags: ['accounts'],
    description: 'Declines the specified invitation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameTransfer = os
  .route({
    method: 'POST',
    path: '/v1/{name}:transfer',
    tags: ['locations'],
    description:
      'Moves a location from an account that the user owns to another account that the same user administers. The user must be an owner of the account the location is currently associated with and must also be at least a manager of the destination account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      destinationAccount: z
        .string()
        .meta({
          description:
            'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAdmins = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/admins',
    tags: ['locations'],
    description: 'Lists all of the admins for the specified location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ListLocationAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAdmins = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/admins',
    tags: ['locations'],
    description:
      'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      account: z
        .string()
        .meta({
          description:
            'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
        })
        .exactOptional(),
      admin: z
        .string()
        .meta({
          description:
            "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
        })
        .exactOptional(),
      pendingInvitation: z
        .boolean()
        .meta({
          description:
            'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
          readOnly: true,
        })
        .exactOptional(),
      role: z
        .enum(['ADMIN_ROLE_UNSPECIFIED', 'PRIMARY_OWNER', 'OWNER', 'MANAGER', 'SITE_MANAGER'])
        .meta({
          description:
            'Required. Specifies the role that this admin uses with the specified Account or Location.',
        })
        .exactOptional(),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentInvitations = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/invitations',
    tags: ['accounts'],
    description: 'Lists pending invitations for the specified account.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
