import { os } from '@orpc/server'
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

export const getLensesLensAliasShares = os
  .route({
    method: 'GET',
    path: '/lenses/{LensAlias}/shares',
    description: 'List the lens shares associated with the lens.',
    successDescription: 'Success',
  })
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
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLensesLensAliasShares = os
  .route({
    method: 'POST',
    path: '/lenses/{LensAlias}/shares',
    description:
      '<p>Create a lens share.</p> <p>The owner of a lens can share it with other Amazon Web Services accounts, users, an organization, and organizational units (OUs) in the same Amazon Web Services Region. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be shared.</p> <p> Shared access to a lens is not removed until the lens invitation is deleted.</p> <p>If you share a lens with an organization or OU, all accounts in the organization or OU are granted access to the lens.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-sharing.html">Sharing a custom lens</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLensesLensAliasVersions = os
  .route({
    method: 'POST',
    path: '/lenses/{LensAlias}/versions',
    description:
      '<p>Create a new lens version.</p> <p>A lens can have up to 100 versions.</p> <p>Use this operation to publish a new lens version after you have imported a lens. The <code>LensAlias</code> is used to identify the lens to be published. The owner of a lens can share the lens with other Amazon Web Services accounts and users in the same Amazon Web Services Region. Only the owner of a lens can delete it. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLensesLensAliasClientRequestTokenLensStatus = os
  .route({
    method: 'DELETE',
    path: '/lenses/{LensAlias}#ClientRequestToken&LensStatus',
    description:
      '<p>Delete an existing lens.</p> <p>Only the owner of a lens can delete it. After the lens is deleted, Amazon Web Services accounts and users that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads. </p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLensesLensAliasSharesShareIdClientRequestToken = os
  .route({
    method: 'DELETE',
    path: '/lenses/{LensAlias}/shares/{ShareId}#ClientRequestToken',
    description:
      '<p>Delete a lens share.</p> <p>After the lens share is deleted, Amazon Web Services accounts, users, organizations, and organizational units (OUs) that you shared the lens with can continue to use it, but they will no longer be able to apply it to new workloads.</p> <note> <p> <b>Disclaimer</b> </p> <p>By sharing your custom lenses with other Amazon Web Services accounts, you acknowledge that Amazon Web Services will make your custom lenses available to those other accounts. Those other accounts may continue to access and use your shared custom lenses even if you delete the custom lenses from your own Amazon Web Services account or terminate your Amazon Web Services account.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLensesLensAliasExport = os
  .route({
    method: 'GET',
    path: '/lenses/{LensAlias}/export',
    description:
      '<p>Export an existing lens.</p> <p>Only the owner of a lens can export it. Lenses provided by Amazon Web Services (Amazon Web Services Official Content) cannot be exported.</p> <p>Lenses are defined in JSON. For more information, see <a href="https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses-format-specification.html">JSON format specification</a> in the <i>Well-Architected Tool User Guide</i>.</p> <note> <p> <b>Disclaimer</b> </p> <p>Do not include or gather personal identifiable information (PII) of end users or other identifiable individuals in or via your custom lenses. If your custom lens or those shared with you and used in your account do include or collect PII you are responsible for: ensuring that the included PII is processed in accordance with applicable law, providing adequate privacy notices, and obtaining necessary consents for processing such data.</p> </note>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLensesLensAlias = os
  .route({
    method: 'GET',
    path: '/lenses/{LensAlias}',
    description: 'Get an existing lens.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLensesLensAliasVersionDifference = os
  .route({
    method: 'GET',
    path: '/lenses/{LensAlias}/versionDifference',
    description: 'Get lens version differences.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLenses = os
  .route({
    method: 'GET',
    path: '/lenses',
    description: 'List the available lenses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z
        .string()
        .meta({ description: 'The token to use to retrieve the next set of results.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
