import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ttl: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({
              description:
                'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          'org-id': Schema.optionalKey(Schema.String),
          'role-id': Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          'expires-at': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(IamRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'IAM Role description' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'IAM Role permissions' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
          'max-session-ttl': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({
                description: 'Maximum TTL requester is allowed to ask for when assuming a role',
              }),
          ),
          'assume-role-policy': Schema.optionalKey(
            IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIamRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIamRoleIdPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'default-service-strategy': Schema.Literals(['allow', 'deny']).annotate({
            description: 'IAM default service strategy',
          }),
          services: Schema.Record(Schema.String, IamServicePolicySchema).annotate({
            description: 'IAM services',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIamRole: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'iam-roles': Schema.optionalKey(Schema.Array(IamRoleSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIamRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 191, {
              expected: 'a string of at most 191 characters',
            }),
          ).annotate({ description: 'IAM Role name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'IAM Role description' }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['bypass-governance-retention', 'reset-iam-organization-policy']),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'IAM Role permissions' }),
          ),
          editable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
            }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'IAM Role labels' })),
          policy: Schema.optionalKey(IamPolicySchema.annotate({ description: 'IAM Role policy' })),
          'assume-role-policy': Schema.optionalKey(
            IamAssumeRolePolicySchema.annotate({ description: 'IAM Assume role policy' }),
          ),
          'max-session-ttl': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanBigInt(0n),
              )
              .annotate({
                description: 'Maximum TTL requester is allowed to ask for when assuming a role',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
