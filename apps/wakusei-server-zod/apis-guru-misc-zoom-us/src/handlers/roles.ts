import { os } from '@orpc/server'
import * as z from 'zod'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Roles'],
    summary: 'List roles',
    description:
      'List [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) on your account\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites** :\n*  Pro or higher plan. \n*  For setting the initial role, you must be the Account Owner. \n*  For subsequent role management, you must be the Account Owner or user with role management permissions.',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of roles returned.',
  })
  .output(
    z
      .object({
        roles: z
          .array(
            z.object({
              description: z.string().meta({ description: 'Role Description' }).exactOptional(),
              id: z.string().meta({ description: 'Role Id' }).exactOptional(),
              name: z.string().meta({ description: 'Role Name' }).exactOptional(),
              total_members: z
                .int()
                .meta({ description: 'Total members in this role' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of Roles objects' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The number of all records available across pages' })
          .exactOptional(),
      })
      .meta({ description: 'List of Roles' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Create a role',
    description:
      'Each Zoom user automatically has a role which can either be owner, administrator, or a member. \n\n**Pre-requisite:**<br>\n* Pro or higher plan.\n* For setting the initial role, you must be the Account Owner.<br>\n* For subsequent role management, you must be the Account Owner or user with role management permissions.<br>\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**Status Code:** `200`<br>\nYou do not have the permission to create a role.',
  })
  .input(
    z.object({
      description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      privileges: z
        .array(z.string())
        .meta({
          description:
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesRoleId = os
  .route({
    method: 'GET',
    path: '/roles/{roleId}',
    tags: ['Roles'],
    summary: 'Get role information',
    description:
      'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list of privileges.\n\nUse this API to get information including specific privileges assigned to a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control).<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**Status Code:** `200`<br>\nInformation about a specific role returned.\n\n**Error Code:** `200`<br>\nYou do not have the permission to retrieve role information.\n',
  })
  .input(z.object({ roleId: z.string() }))
  .output(
    z.object({
      description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
      id: z.string().meta({ description: 'Role Id.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      privileges: z
        .array(z.string())
        .meta({
          description:
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
        })
        .exactOptional(),
      sub_account_privileges: z
        .object({
          second_level: z
            .int()
            .meta({
              description:
                'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
        })
        .exactOptional(),
      total_members: z
        .int()
        .meta({ description: 'Total members assigned to that role.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/roles/{roleId}',
    tags: ['Roles'],
    summary: 'Delete a role',
    description:
      'Each Zoom user automatically has a role which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to delete a role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription: '**Error Code:** `200`<br>\nRole not found.',
  })
  .input(z.object({ roleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRolesRoleId = os
  .route({
    method: 'PATCH',
    path: '/roles/{roleId}',
    tags: ['Roles'],
    summary: 'Update role information',
    description:
      'Each Zoom user automatically has a [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) which can either be owner, administrator, or a member. Account Owners and users with edit privileges for Role management can add customized roles with a list.\n\nUse this API to change the privileges, name and description of a specific role.<br>\n**Pre-requisite:**<br>\n* A Pro or higher plan.<br>\n* For role management and updates, you must be the Account Owner or user with role management permissions.<br>**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**Error Code:** `200`<br>\nThe account must be a paid account to update the role.',
  })
  .input(
    z.object({
      roleId: z.string(),
      description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
      id: z.string().meta({ description: 'Role Id.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      privileges: z
        .array(z.string())
        .meta({
          description:
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
        })
        .exactOptional(),
      sub_account_privileges: z
        .object({
          second_level: z
            .int()
            .meta({
              description:
                'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
        })
        .exactOptional(),
      total_members: z
        .int()
        .meta({ description: 'Total members assigned to that role.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesRoleIdMembers = os
  .route({
    method: 'GET',
    path: '/roles/{roleId}/members',
    tags: ['Roles'],
    summary: 'List members in a role',
    description:
      'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to list all the members that are assigned a specific role.\n\n**Scope:** `role:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>**Prerequisites:**<br>\n* A Pro or a higher plan.',
    successDescription: '**HTTP Status Code:** `200`<br>\nSuccess',
  })
  .input(
    z.object({
      roleId: z.string(),
      page_count: z.string().exactOptional(),
      page_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        members: z
          .array(
            z.object({
              department: z.string().meta({ description: 'Member Department' }).exactOptional(),
              email: z.string().meta({ description: 'Member Email' }).exactOptional(),
              first_name: z.string().meta({ description: 'Member First Name' }).exactOptional(),
              id: z.string().meta({ description: 'Member ID' }).exactOptional(),
              last_name: z.string().meta({ description: 'Member Last Name' }).exactOptional(),
              type: z.int().meta({ description: 'Member Type' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of a Role Members' })
          .exactOptional(),
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({ description: 'The page number of the current results.' })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned within a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'List of a Role Members' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRolesRoleIdMembers = os
  .route({
    method: 'POST',
    path: '/roles/{roleId}/members',
    tags: ['Roles'],
    summary: 'Assign a role',
    description:
      'User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to [assign a role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control#h_748b6fd8-5057-4cf4-bbfd-787909c09db0) to members.\n\n**Scopes:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>Members Added',
  })
  .input(
    z.object({
      roleId: z.string(),
      members: z
        .array(
          z.object({
            email: z
              .email()
              .meta({
                description:
                  'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'User ID of the user to whom you would like to assign the role. ',
              })
              .exactOptional(),
          }),
        )
        .max(30)
        .meta({
          description:
            'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      add_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date and time at which the members are assigned to the role.' })
        .exactOptional(),
      ids: z.string().meta({ description: 'User ID' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesRoleIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/roles/{roleId}/members/{memberId}',
    tags: ['Roles'],
    summary: 'Unassign a role',
    description:
      "User [roles](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) can have a set of permissions that allows access only to the pages a user needs to view or edit. Use this API to unassign a user's role.\n\n**Scope:** `role:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**<br>\n* A Pro or a higher plan.",
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nRole withdrawn from user.',
  })
  .input(z.object({ roleId: z.string(), memberId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
