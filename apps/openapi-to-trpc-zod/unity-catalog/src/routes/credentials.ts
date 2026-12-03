import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        max_results: z.int32().max(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        purpose: CredentialPurposeSchema.exactOptional(),
      }),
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
    .input(z.object({ name: z.string() }))
    .output(CredentialInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialsName: t.procedure
    .input(z.object({ name: z.string(), force: z.boolean().exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCredentialsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        comment: z
          .string()
          .meta({ description: 'Comment associated with the credential.' })
          .exactOptional(),
        owner: z
          .string()
          .meta({ description: 'Username of the new owner. The user must already exist.' })
          .exactOptional(),
        aws_iam_role: AwsIamRoleRequestSchema.exactOptional(),
        s3_compatible: S3CompatibleRequestSchema.exactOptional(),
        new_name: z.string().meta({ description: 'New name for the credential.' }).exactOptional(),
      }),
    )
    .output(CredentialInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
