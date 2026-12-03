import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      roleAlias: v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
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
    v.object({
      roleAlias: v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      roleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The role ARN.'),
      ),
      credentialDurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(
            '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        ),
      ),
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
    v.object({
      roleAlias: v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      roleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The role ARN.'),
        ),
      ),
      credentialDurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          ),
        ),
      ),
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
    v.object({
      roleAlias: v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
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
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      marker: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
      ),
      isAscendingOrder: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListRoleAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
