import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AwsIamRoleRequestSchema,
  CreateCredentialRequestSchema,
  CredentialInfoSchema,
  CredentialPurposeSchema,
  ListCredentialsResponseSchema,
  S3CompatibleRequestSchema,
} from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isLessThanOrEqualTo(1000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          purpose: Schema.optionalKey(CredentialPurposeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCredentialRequestSchema))
    .output(Schema.toStandardSchemaV1(CredentialInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(CredentialInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCredentialsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Comment associated with the credential.' }),
          ),
          owner: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the new owner. The user must already exist.',
            }),
          ),
          aws_iam_role: Schema.optionalKey(AwsIamRoleRequestSchema),
          s3_compatible: Schema.optionalKey(S3CompatibleRequestSchema),
          new_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New name for the credential.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
