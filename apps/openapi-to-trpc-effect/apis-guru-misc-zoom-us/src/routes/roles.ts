import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Role Description' }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id' })),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Role Name' })),
                total_members: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total members in this role',
                  }),
                ),
              }),
            ).annotate({ description: 'List of Roles objects' }),
          ),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of all records available across pages',
            }),
          ),
        }).annotate({ description: 'List of Roles' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Schema.optionalKey(
            Schema.Struct({
              second_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                }),
              ),
            }).annotate({
              description:
                'This field will only be displayed to accounts that are enrolled in a partner plan and follow the master accounts and sub accounts structure.',
            }),
          ),
          total_members: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total members assigned to that role.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the role.' }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'Role Id.' })),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the role.' })),
          privileges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Privileges assigned to the role. Can be one or a combination of [these permissions](https://marketplace.zoom.us/docs/api-reference/other-references/privileges).\n',
            }),
          ),
          sub_account_privileges: Schema.optionalKey(
            Schema.Struct({
              second_level: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Indicates how the account can manage sub accounts. The value can be one of the following:<br>\n`1`: Manage the sub account as an owner of the account.<br>\n`2`: Manage the sub account with the same privileges as the current account.<br>\n`3`: Manage the sub account with specified privileges.',
                }),
              ),
            }).annotate({
              description:
                'This field will only be displayed to accounts that are enrolled in the partner plan and follow master accounts and sub accounts structure.',
            }),
          ),
          total_members: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total members assigned to that role.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String,
          page_count: Schema.optionalKey(Schema.String),
          page_number: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                department: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Member Department' }),
                ),
                email: Schema.optionalKey(Schema.String.annotate({ description: 'Member Email' })),
                first_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Member First Name' }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Member ID' })),
                last_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Member Last Name' }),
                ),
                type: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Member Type' }),
                ),
              }),
            ).annotate({ description: 'List of a Role Members' }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_number: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page number of the current results.' }),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'The number of records returned within a single API call.' }),
          total_records: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of all the records available across pages.',
            }),
          ),
        }).annotate({ description: 'List of a Role Members' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesRoleIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleId: Schema.String,
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description:
                      'Email address of the user to whom you would like to assign the role. Provide either the userId in the ID field or the email address in the email field. If both fields are provided, only userId is used.',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'User ID of the user to whom you would like to assign the role. ',
                  }),
                ),
              }),
            )
              .check(Schema.isMaxLength(30))
              .annotate({
                description:
                  'Array of userId/user email of users to whom you would like to assign this role. Upto 30 users can be assigned a role at once.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date and time at which the members are assigned to the role.',
            }),
          ),
          ids: Schema.optionalKey(Schema.String.annotate({ description: 'User ID' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String, memberId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
