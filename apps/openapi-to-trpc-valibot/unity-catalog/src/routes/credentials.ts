import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          max_results: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
          page_token: v.string(),
          purpose: CredentialPurposeSchema,
        }),
      ),
    )
    .output(ListCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCredentials: t.procedure
    .input(CreateCredentialRequestSchema)
    .output(CredentialInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(CredentialInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialsName: t.procedure
    .input(v.object({ name: v.string(), force: v.optional(v.boolean()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCredentialsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        comment: v.optional(
          v.pipe(v.string(), v.description('Comment associated with the credential.')),
        ),
        owner: v.optional(
          v.pipe(
            v.string(),
            v.description('Username of the new owner. The user must already exist.'),
          ),
        ),
        aws_iam_role: v.optional(AwsIamRoleRequestSchema),
        s3_compatible: v.optional(S3CompatibleRequestSchema),
        new_name: v.optional(v.pipe(v.string(), v.description('New name for the credential.'))),
      }),
    )
    .output(CredentialInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
