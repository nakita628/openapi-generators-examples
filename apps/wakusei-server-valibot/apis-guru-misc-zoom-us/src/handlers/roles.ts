import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.partial(
        v.object({
          roles: v.pipe(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(v.string(), v.description('Role Description')),
                  id: v.pipe(v.string(), v.description('Role Id')),
                  name: v.pipe(v.string(), v.description('Role Name')),
                  total_members: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Total members in this role'),
                  ),
                }),
              ),
            ),
            v.description('List of Roles objects'),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of all records available across pages'),
          ),
        }),
      ),
      v.description('List of Roles'),
    ),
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
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the role.')),
        name: v.pipe(v.string(), v.description('Name of the role.')),
        privileges: v.pipe(
          v.array(v.string()),
          v.description(
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
          ),
        ),
      }),
    ),
  )
  .output(v.any())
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
  .input(v.object({ roleId: v.string() }))
  .output(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the role.')),
        id: v.pipe(v.string(), v.description('Role Id.')),
        name: v.pipe(v.string(), v.description('Name of the role.')),
        privileges: v.pipe(
          v.array(v.string()),
          v.description(
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          ),
        ),
        sub_account_privileges: v.pipe(
          v.partial(
            v.object({
              second_level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                ),
              ),
            }),
          ),
          v.description(
            'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
          ),
        ),
        total_members: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total members assigned to that role.'),
        ),
      }),
    ),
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
  .input(v.object({ roleId: v.string() }))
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
    v.object({
      roleId: v.string(),
      description: v.optional(v.pipe(v.string(), v.description('Description of the role.'))),
      id: v.optional(v.pipe(v.string(), v.description('Role Id.'))),
      name: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
      privileges: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
          ),
        ),
      ),
      sub_account_privileges: v.optional(
        v.pipe(
          v.partial(
            v.object({
              second_level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                ),
              ),
            }),
          ),
          v.description(
            'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
          ),
        ),
      ),
      total_members: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total members assigned to that role.'),
        ),
      ),
    }),
  )
  .output(v.any())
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
    v.object({
      roleId: v.string(),
      page_count: v.optional(v.string()),
      page_number: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      next_page_token: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        members: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  department: v.pipe(v.string(), v.description('Member Department')),
                  email: v.pipe(v.string(), v.description('Member Email')),
                  first_name: v.pipe(v.string(), v.description('Member First Name')),
                  id: v.pipe(v.string(), v.description('Member ID')),
                  last_name: v.pipe(v.string(), v.description('Member Last Name')),
                  type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Member Type')),
                }),
              ),
            ),
            v.description('List of a Role Members'),
          ),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            ),
          ),
        ),
        page_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of pages returned for the request made.'),
          ),
        ),
        page_number: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page number of the current results.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
          v.description('The number of records returned within a single API call.'),
        ),
        total_records: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of all the records available across pages.'),
          ),
        ),
      }),
      v.description('List of a Role Members'),
    ),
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
    v.object({
      roleId: v.string(),
      members: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description(
                      'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                    ),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description(
                      'User ID of the user to whom you would like to assign the role. ',
                    ),
                  ),
                }),
              ),
            ),
            v.maxLength(30),
          ),
          v.description(
            'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        add_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date and time at which the members are assigned to the role.'),
        ),
        ids: v.pipe(v.string(), v.description('User ID')),
      }),
    ),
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
  .input(v.object({ roleId: v.string(), memberId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
