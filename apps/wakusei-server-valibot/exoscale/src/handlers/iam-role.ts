import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ttl: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.gtValue(0n),
        ),
        v.description(
          'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        key: v.string(),
        name: v.string(),
        'org-id': v.string(),
        'role-id': v.string(),
        secret: v.string(),
        'expires-at': v.string(),
      }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('IAM Role description'),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('IAM Role permissions'),
        ),
      ),
      labels: v.optional(LabelsSchema),
      'max-session-ttl': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
        ),
      ),
      'assume-role-policy': v.optional(IamAssumeRolePolicySchema),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'default-service-strategy': v.pipe(
        v.picklist(['allow', 'deny']),
        v.description('IAM default service strategy'),
      ),
      services: v.pipe(v.record(v.string(), IamServicePolicySchema), v.description('IAM services')),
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
  .output(v.partial(v.object({ 'iam-roles': v.array(IamRoleSchema) })))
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
        v.description('IAM Role name'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('IAM Role description'),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.picklist(['bypass-governance-retention', 'reset-iam-organization-policy'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('IAM Role permissions'),
        ),
      ),
      editable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
          ),
        ),
      ),
      labels: v.optional(v.pipe(LabelsSchema, v.description('IAM Role labels'))),
      policy: v.optional(v.pipe(IamPolicySchema, v.description('IAM Role policy'))),
      'assume-role-policy': v.optional(
        v.pipe(IamAssumeRolePolicySchema, v.description('IAM Assume role policy')),
      ),
      'max-session-ttl': v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.gtValue(0n),
          ),
          v.description('Maximum TTL requester is allowed to ask for when assuming a role'),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
