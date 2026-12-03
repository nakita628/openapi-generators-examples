import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateLensShareOutputSchema,
  CreateLensVersionOutputSchema,
  ExportLensOutputSchema,
  GetLensOutputSchema,
  GetLensVersionDifferenceOutputSchema,
  ListLensSharesOutputSchema,
  ListLensesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const lensesRouter = t.router({
  getLensesLensAliasShares: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        SharedWithPrefix: z.string().max(100).exactOptional(),
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
        Status: z
          .enum([
            'ACCEPTED',
            'REJECTED',
            'PENDING',
            'REVOKED',
            'EXPIRED',
            'ASSOCIATING',
            'ASSOCIATED',
            'FAILED',
          ])
          .meta({ description: 'The status of a workload share.' })
          .exactOptional(),
      }),
    )
    .output(ListLensSharesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLensesLensAliasShares: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        SharedWith: z
          .string()
          .min(12)
          .max(2048)
          .meta({
            description:
              'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .output(CreateLensShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLensesLensAliasVersions: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        LensVersion: z
          .string()
          .min(1)
          .max(32)
          .meta({ description: 'The version of the lens being created.' }),
        IsMajorVersion: z
          .boolean()
          .meta({ description: 'Set to true if this new major lens version.' })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .output(CreateLensVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLensesLensAliasClientRequestTokenLensStatus: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        LensStatus: z.enum(['ALL', 'DRAFT', 'PUBLISHED']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLensesLensAliasSharesShareIdClientRequestToken: t.procedure
    .input(
      z.object({
        ShareId: z
          .string()
          .regex(/[0-9a-f]{32}/)
          .meta({ description: 'The ID associated with the workload share.' }),
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAliasExport: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        LensVersion: z.string().min(1).max(32).exactOptional(),
      }),
    )
    .output(ExportLensOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAlias: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        LensVersion: z.string().min(1).max(32).exactOptional(),
      }),
    )
    .output(GetLensOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAliasVersionDifference: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          }),
        BaseLensVersion: z.string().min(1).max(32).exactOptional(),
        TargetLensVersion: z.string().min(1).max(32).exactOptional(),
      }),
    )
    .output(GetLensVersionDifferenceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLenses: t.procedure
    .input(
      z.object({
        NextToken: z
          .string()
          .meta({ description: 'The token to use to retrieve the next set of results.' })
          .exactOptional(),
        MaxResults: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The maximum number of results to return for this request.' })
          .exactOptional(),
        LensType: z.enum(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF']).exactOptional(),
        LensStatus: z.enum(['ALL', 'DRAFT', 'PUBLISHED']).exactOptional(),
        LensName: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'The full name of the lens.' })
          .exactOptional(),
      }),
    )
    .output(ListLensesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
