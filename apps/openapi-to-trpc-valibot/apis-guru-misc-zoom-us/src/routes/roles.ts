import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure
    .input(v.object({ roleId: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleIdMembers: t.procedure
    .input(
      v.object({
        roleId: v.string(),
        page_count: v.optional(v.string()),
        page_number: v.optional(v.pipe(v.number(), v.integer()), 1),
        next_page_token: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesRoleIdMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleIdMembersMemberId: t.procedure
    .input(v.object({ roleId: v.string(), memberId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
