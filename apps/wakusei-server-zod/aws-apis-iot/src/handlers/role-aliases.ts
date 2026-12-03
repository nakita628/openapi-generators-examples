import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateRoleAliasResponseSchema,
  DeleteRoleAliasResponseSchema,
  DescribeRoleAliasResponseSchema,
  ListRoleAliasesResponseSchema,
  TagSchema,
  UpdateRoleAliasResponseSchema,
} from '../components'

export const getRoleAliasesRoleAlias = os
  .route({
    method: 'GET',
    path: '/role-aliases/{roleAlias}',
    description:
      '<p>Describes a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeRoleAlias</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoleAliasesRoleAlias = os
  .route({
    method: 'POST',
    path: '/role-aliases/{roleAlias}',
    description:
      '<p>Creates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateRoleAlias</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoleAliasesRoleAlias = os
  .route({
    method: 'PUT',
    path: '/role-aliases/{roleAlias}',
    description:
      '<p>Updates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateRoleAlias</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      roleAlias: z
        .string()
        .regex(/[\w=,@-]+/)
        .min(1)
        .max(128),
      roleArn: z.string().min(20).max(2048).meta({ description: 'The role ARN.' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoleAliasesRoleAlias = os
  .route({
    method: 'DELETE',
    path: '/role-aliases/{roleAlias}',
    description:
      '<p>Deletes a role alias</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRoleAlias</a> action.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoleAliases = os
  .route({
    method: 'GET',
    path: '/role-aliases',
    description:
      '<p>Lists the role aliases registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListRoleAliases</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      isAscendingOrder: z.stringbool().exactOptional(),
    }),
  )
  .output(ListRoleAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
