import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRoleAliasResponseSchema,
  DeleteRoleAliasResponseSchema,
  DescribeRoleAliasResponseSchema,
  ListRoleAliasesResponseSchema,
  TagSchema,
  UpdateRoleAliasResponseSchema,
} from '../components'

const t = initTRPC.create()

export const roleAliasesRouter = t.router({
  getRoleAliasesRoleAlias: t.procedure
    .input(
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeRoleAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRoleAliasesRoleAlias: t.procedure
    .input(
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The role ARN.' })
          .exactOptional(),
        credentialDurationSeconds: z
          .int()
          .min(900)
          .max(43200)
          .meta({
            description:
              '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAliasesRoleAlias: t.procedure
    .input(
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        roleArn: z.string().min(20).max(2048).meta({ description: 'The role ARN.' }),
        credentialDurationSeconds: z
          .int()
          .min(900)
          .max(43200)
          .meta({
            description:
              '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAliasesRoleAlias: t.procedure
    .input(
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteRoleAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAliases: t.procedure
    .input(
      z.object({
        pageSize: z.int().min(1).max(250).exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.boolean().exactOptional(),
      }),
    )
    .output(ListRoleAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
