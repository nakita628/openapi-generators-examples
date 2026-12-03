import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  IamServicePolicySchema,
  LabelsSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const iamRoleRouter = t.router({
  postIamRoleIdAssume: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRoleId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(IamRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleId: t.procedure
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
        labels: LabelsSchema.meta({ description: 'IAM Role labels' }).exactOptional(),
        'max-session-ttl': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().positive())
          .meta({ description: 'Maximum TTL requester is allowed to ask for when assuming a role' })
          .exactOptional(),
        'assume-role-policy': IamAssumeRolePolicySchema.meta({
          description: 'IAM Assume role policy',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIamRoleId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleIdPolicy: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'default-service-strategy': z
          .enum(['allow', 'deny'])
          .meta({ description: 'IAM default service strategy' }),
        services: z
          .record(z.string(), IamServicePolicySchema)
          .meta({ description: 'IAM services' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRole: t.procedure
    .output(z.object({ 'iam-roles': z.array(IamRoleSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIamRole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
