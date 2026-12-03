import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountSchema,
  AdminSchema,
  EmptySchema,
  ListAccountsResponseSchema,
  ListInvitationsResponseSchema,
  ListLocationAdminsResponseSchema,
  OrganizationInfoSchema,
} from './components'

export const contract = {
  getV1Accounts: oc
    .route({
      method: 'GET',
      path: '/v1/accounts',
      tags: ['accounts'],
      description:
        'Lists all of the accounts for the authenticated user. This includes all accounts that the user owns, as well as any accounts for which the user has management rights.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        parentAccount: v.optional(v.string()),
      }),
    )
    .output(ListAccountsResponseSchema),
  postV1Accounts: oc
    .route({
      method: 'POST',
      path: '/v1/accounts',
      tags: ['accounts'],
      description:
        'Creates an account with the specified name and type under the given parent. - Personal accounts and Organizations cannot be created. - User Groups cannot be created with a Personal account as primary owner. - Location Groups cannot be created with a primary owner of a Personal account if the Personal account is in an Organization. - Location Groups cannot own Location Groups.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The name of the account. For an account of type `PERSONAL`, this is the first and last name of the user account.',
            ),
          ),
        ),
        accountNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Account reference number if provisioned.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. The resource name, in the format `accounts/{account_id}`.'),
          ),
        ),
        organizationInfo: v.optional(OrganizationInfoSchema),
        permissionLevel: v.optional(
          v.pipe(
            v.picklist(['PERMISSION_LEVEL_UNSPECIFIED', 'OWNER_LEVEL', 'MEMBER_LEVEL']),
            v.description(
              'Output only. Specifies the permission level the user has for this account.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        primaryOwner: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Input only. The resource name of the account which will be the primary owner of the account being created. It should be of the form `accounts/{account_id}`.',
            ),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'ACCOUNT_ROLE_UNSPECIFIED',
              'PRIMARY_OWNER',
              'OWNER',
              'MANAGER',
              'SITE_MANAGER',
            ]),
            v.description('Output only. Specifies the AccountRole of this account.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'ACCOUNT_TYPE_UNSPECIFIED',
              'PERSONAL',
              'LOCATION_GROUP',
              'USER_GROUP',
              'ORGANIZATION',
            ]),
            v.description(
              'Required. Contains the type of account. Accounts of type PERSONAL and ORGANIZATION cannot be created using this API.',
            ),
          ),
        ),
        verificationState: v.optional(
          v.pipe(
            v.picklist([
              'VERIFICATION_STATE_UNSPECIFIED',
              'VERIFIED',
              'UNVERIFIED',
              'VERIFICATION_REQUESTED',
            ]),
            v.description(
              'Output only. If verified, future locations that are created are automatically connected to Google Maps, and have Google+ pages created, without requiring moderation.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        vettedState: v.optional(
          v.pipe(
            v.picklist(['VETTED_STATE_UNSPECIFIED', 'NOT_VETTED', 'VETTED', 'INVALID']),
            v.description(
              'Output only. Indicates whether the account is vetted by Google. A vetted account is able to verify locations via the VETTED_PARTNER method.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(AccountSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['accounts'],
      description:
        'Gets the specified account. Returns `NOT_FOUND` if the account does not exist or if the caller does not have access rights to it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(AccountSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Removes the specified admin as a manager of the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['locations'],
      description:
        'Updates the Admin for the specified location. Only the AdminRole of the Admin can be updated.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
            ),
          ),
        ),
        admin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
            ),
          ),
        ),
        pendingInvitation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'ADMIN_ROLE_UNSPECIFIED',
              'PRIMARY_OWNER',
              'OWNER',
              'MANAGER',
              'SITE_MANAGER',
            ]),
            v.description(
              'Required. Specifies the role that this admin uses with the specified Account or Location.',
            ),
          ),
        ),
      }),
    )
    .output(AdminSchema),
  postV1NameAccept: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:accept',
      tags: ['accounts'],
      description: 'Accepts the specified invitation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1NameDecline: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:decline',
      tags: ['accounts'],
      description: 'Declines the specified invitation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1NameTransfer: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:transfer',
      tags: ['locations'],
      description:
        'Moves a location from an account that the user owns to another account that the same user administers. The user must be an owner of the account the location is currently associated with and must also be at least a manager of the destination account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        destinationAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Name of the account resource to transfer the location to (for example, "accounts/{account}").',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema),
  getV1ParentAdmins: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/admins',
      tags: ['locations'],
      description: 'Lists all of the admins for the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ListLocationAdminsResponseSchema),
  postV1ParentAdmins: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/admins',
      tags: ['locations'],
      description:
        'Invites the specified user to become an administrator for the specified location. The invitee must accept the invitation in order to be granted access to the location. See AcceptInvitation to programmatically accept an invitation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The name of the Account resource that this Admin refers to. Used when calling locations.admins.create to invite a LocationGroup as an admin. If both this field and `admin` are set on `CREATE` requests, this field takes precedence and the email address in `admin` will be ignored. Format: `accounts/{account}`.',
            ),
          ),
        ),
        admin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The name of the admin. When making the initial invitation, this is the invitee's email address. On `GET` calls, the user's email address is returned if the invitation is still pending. Otherwise, it contains the user's first and last names. This field is only needed to be set during admin creation.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name. For account admins, this is in the form: `accounts/{account_id}/admins/{admin_id}` For location admins, this is in the form: `locations/{location_id}/admins/{admin_id}` This field will be ignored if set during admin creation.',
            ),
          ),
        ),
        pendingInvitation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether this admin has a pending invitation for the specified resource.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.picklist([
              'ADMIN_ROLE_UNSPECIFIED',
              'PRIMARY_OWNER',
              'OWNER',
              'MANAGER',
              'SITE_MANAGER',
            ]),
            v.description(
              'Required. Specifies the role that this admin uses with the specified Account or Location.',
            ),
          ),
        ),
      }),
    )
    .output(AdminSchema),
  getV1ParentInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/invitations',
      tags: ['accounts'],
      description: 'Lists pending invitations for the specified account.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(ListInvitationsResponseSchema),
}
