import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRoleId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleId: t.procedure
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
        labels: v.optional(v.pipe(LabelsSchema, v.description('IAM Role labels'))),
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
        'assume-role-policy': v.optional(
          v.pipe(IamAssumeRolePolicySchema, v.description('IAM Assume role policy')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIamRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleIdPolicy: t.procedure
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
        services: v.pipe(
          v.record(v.string(), IamServicePolicySchema),
          v.description('IAM services'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRole: t.procedure
    .output(v.partial(v.object({ 'iam-roles': v.array(IamRoleSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIamRole: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
