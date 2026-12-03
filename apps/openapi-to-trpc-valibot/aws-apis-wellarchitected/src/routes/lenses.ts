import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        SharedWithPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        Status: v.optional(
          v.pipe(
            v.picklist([
              'ACCEPTED',
              'REJECTED',
              'PENDING',
              'REVOKED',
              'EXPIRED',
              'ASSOCIATING',
              'ASSOCIATED',
              'FAILED',
            ]),
            v.description('The status of a workload share.'),
          ),
        ),
      }),
    )
    .output(ListLensSharesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLensesLensAliasShares: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        SharedWith: v.pipe(
          v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateLensShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLensesLensAliasVersions: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The version of the lens being created.'),
        ),
        IsMajorVersion: v.optional(
          v.pipe(v.boolean(), v.description('Set to true if this new major lens version.')),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .output(CreateLensVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLensesLensAliasClientRequestTokenLensStatus: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
        LensStatus: v.picklist(['ALL', 'DRAFT', 'PUBLISHED']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLensesLensAliasSharesShareIdClientRequestToken: t.procedure
    .input(
      v.object({
        ShareId: v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
          v.description('The ID associated with the workload share.'),
        ),
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        ClientRequestToken: v.pipe(
          v.string(),
          v.description(
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAliasExport: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(ExportLensOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAlias: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        LensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(GetLensOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLensesLensAliasVersionDifference: t.procedure
    .input(
      v.object({
        LensAlias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        ),
        BaseLensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
        TargetLensVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
      }),
    )
    .output(GetLensVersionDifferenceOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLenses: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.string(),
            v.description('The token to use to retrieve the next set of results.'),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
            v.description('The maximum number of results to return for this request.'),
          ),
          LensType: v.picklist(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF']),
          LensStatus: v.picklist(['ALL', 'DRAFT', 'PUBLISHED']),
          LensName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('The full name of the lens.'),
          ),
        }),
      ),
    )
    .output(ListLensesOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
