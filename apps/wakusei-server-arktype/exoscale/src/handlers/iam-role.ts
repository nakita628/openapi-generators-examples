import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

export const postIamRoleIdAssume = os
  .route({
    method: 'POST',
    path: '/iam-role/{id}/assume',
    tags: ['role'],
    summary: '[BETA] Request generation of key/secret that allow caller to assume target role',
    description: '[BETA] Request generation of key/secret that allow caller to assume target role',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      ttl: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe(
          'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        ),
    }),
  )
  .output(
    type({
      'key?': 'string',
      'name?': 'string',
      'org-id?': 'string',
      'role-id?': 'string',
      'secret?': 'string',
      'expires-at?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIamRoleId = os
  .route({
    method: 'GET',
    path: '/iam-role/{id}',
    tags: ['role'],
    summary: 'Retrieve IAM Role',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(IamRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIamRoleId = os
  .route({
    method: 'PUT',
    path: '/iam-role/{id}',
    tags: ['role'],
    summary: 'Update IAM Role',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM Role description'),
      'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('IAM Role permissions'),
      'labels?': LabelsSchema,
      'max-session-ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
      'assume-role-policy?': IamAssumeRolePolicySchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIamRoleId = os
  .route({
    method: 'DELETE',
    path: '/iam-role/{id}',
    tags: ['role'],
    summary: 'Delete IAM Role',
    successDescription: '200',
  })
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIamRoleIdPolicy = os
  .route({
    method: 'PUT',
    path: '/iam-role/{id}:policy',
    tags: ['role'],
    summary: 'Update IAM Role Policy',
    successDescription: '200',
  })
  .input(
    type({
      id: type('string.uuid'),
      'default-service-strategy': type("'allow' | 'deny'").describe('IAM default service strategy'),
      services: type({ '[string]': IamServicePolicySchema }).describe('IAM services'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIamRole = os
  .route({
    method: 'GET',
    path: '/iam-role',
    tags: ['role'],
    summary: 'List IAM Roles',
    successDescription: '200',
  })
  .output(type({ 'iam-roles?': type(IamRoleSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIamRole = os
  .route({
    method: 'POST',
    path: '/iam-role',
    tags: ['role'],
    summary: 'Create IAM Role',
    successDescription: '200',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
        .describe('IAM Role name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('IAM Role description'),
      'permissions?': type("'bypass-governance-retention' | 'reset-iam-organization-policy'")
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('IAM Role permissions'),
      'editable?': type('boolean').describe(
        'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
      ),
      'labels?': LabelsSchema.describe('IAM Role labels'),
      'policy?': IamPolicySchema.describe('IAM Role policy'),
      'assume-role-policy?': IamAssumeRolePolicySchema.describe('IAM Assume role policy'),
      'max-session-ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
        .describe('Maximum TTL requester is allowed to ask for when assuming a role'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
