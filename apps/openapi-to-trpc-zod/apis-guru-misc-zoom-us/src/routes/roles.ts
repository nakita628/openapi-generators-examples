import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure
    .input(z.object({ roleId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleIdMembers: t.procedure
    .input(
      z.object({
        roleId: z.string(),
        page_count: z.string().exactOptional(),
        page_number: z.int().default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_size: z.int().max(300).default(30).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesRoleIdMembers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleIdMembersMemberId: t.procedure
    .input(z.object({ roleId: z.string(), memberId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
