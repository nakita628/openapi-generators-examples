import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      roleArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The role ARN.'),
      'credentialDurationSeconds?': type(
        'number.integer >= 900 & number.integer <= 43200',
      ).describe(
        '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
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
    type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'roleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The role ARN.'),
      'credentialDurationSeconds?': type(
        'number.integer >= 900 & number.integer <= 43200',
      ).describe(
        '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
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
    type({
      roleAlias: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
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
    type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'isAscendingOrder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ListRoleAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
