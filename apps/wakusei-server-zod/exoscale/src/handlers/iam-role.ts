import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      ttl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({
          description:
            'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
        }),
    }),
  )
  .output(
    z.object({
      key: z.string().exactOptional(),
      name: z.string().exactOptional(),
      'org-id': z.string().exactOptional(),
      'role-id': z.string().exactOptional(),
      secret: z.string().exactOptional(),
      'expires-at': z.string().exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      description: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'IAM Role description' })
        .exactOptional(),
      permissions: z
        .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'IAM Role permissions' })
        .exactOptional(),
      labels: LabelsSchema.exactOptional(),
      'max-session-ttl': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
        .exactOptional(),
      'assume-role-policy': IamAssumeRolePolicySchema.exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
    z.object({
      id: z.uuid(),
      'default-service-strategy': z
        .enum(['allow', 'deny'])
        .meta({ description: 'IAM default service strategy' }),
      services: z.record(z.string(), IamServicePolicySchema).meta({ description: 'IAM services' }),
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
  .output(z.object({ 'iam-roles': z.array(IamRoleSchema).exactOptional() }))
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
    z.object({
      name: z.string().min(1).max(191).meta({ description: 'IAM Role name' }),
      description: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'IAM Role description' })
        .exactOptional(),
      permissions: z
        .array(z.enum(['bypass-governance-retention', 'reset-iam-organization-policy']))
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'IAM Role permissions' })
        .exactOptional(),
      editable: z
        .boolean()
        .meta({
          description:
            'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
        })
        .exactOptional(),
      labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
      policy: IamPolicySchema.meta({ description: 'IAM Role policy' }).exactOptional(),
      'assume-role-policy': IamAssumeRolePolicySchema.meta({
        description: 'IAM Assume role policy',
      }).exactOptional(),
      'max-session-ttl': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().positive())
        .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
