import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutoExportRevisionToS3RequestDetailsSchema,
  CreateDataSetResponseSchema,
  CreateEventActionResponseSchema,
  CreateJobResponseSchema,
  CreateRevisionResponseSchema,
  CreateS3DataAccessFromS3BucketRequestDetailsSchema,
  ExportAssetToSignedUrlRequestDetailsSchema,
  ExportAssetsToS3RequestDetailsSchema,
  ExportRevisionsToS3RequestDetailsSchema,
  GetAssetResponseSchema,
  GetDataSetResponseSchema,
  GetEventActionResponseSchema,
  GetJobResponseSchema,
  GetRevisionResponseSchema,
  ImportAssetFromApiGatewayApiRequestDetailsSchema,
  ImportAssetFromSignedUrlRequestDetailsSchema,
  ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
  ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
  ImportAssetsFromS3RequestDetailsSchema,
  ListDataSetRevisionsResponseSchema,
  ListDataSetsResponseSchema,
  ListEventActionsResponseSchema,
  ListJobsResponseSchema,
  ListRevisionAssetsResponseSchema,
  RevisionPublishedSchema,
  RevokeRevisionResponseSchema,
  StartJobResponseSchema,
  StringSchema,
  UpdateAssetResponseSchema,
  UpdateDataSetResponseSchema,
  UpdateEventActionResponseSchema,
  UpdateRevisionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1JobsJobId: t.procedure
    .input(z.object({ JobId: z.string() }))
    .output(GetJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JobsJobId: t.procedure.input(z.object({ JobId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1JobsJobId: t.procedure
    .input(z.object({ JobId: z.string() }))
    .output(StartJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSets: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(200).exactOptional(),
        nextToken: z.string().exactOptional(),
        origin: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSets: t.procedure
    .input(
      z.object({
        AssetType: z
          .enum([
            'S3_SNAPSHOT',
            'REDSHIFT_DATA_SHARE',
            'API_GATEWAY_API',
            'S3_DATA_ACCESS',
            'LAKE_FORMATION_DATA_PERMISSION',
          ])
          .meta({ description: 'The type of asset that is added to a data set.' }),
        Description: z
          .string()
          .meta({
            description:
              'A description for the data set. This value can be up to 16,348 characters long.',
          }),
        Name: z.string().meta({ description: 'The name of the data set.' }),
        Tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventActions: t.procedure
    .input(
      z.object({
        eventSourceId: z.string().exactOptional(),
        maxResults: z.int().min(1).max(200).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListEventActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EventActions: t.procedure
    .input(
      z.object({
        Action: z
          .object({
            ExportRevisionToS3: z
              .intersection(
                AutoExportRevisionToS3RequestDetailsSchema,
                z
                  .any()
                  .meta({ description: 'Details for the export revision to Amazon S3 action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs after a certain event.' }),
        Event: z
          .object({
            RevisionPublished: z
              .intersection(
                RevisionPublishedSchema,
                z.any().meta({ description: 'What occurs to start the revision publish action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs to start an action.' }),
      }),
    )
    .output(CreateEventActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Jobs: t.procedure
    .input(
      z.object({
        dataSetId: z.string().exactOptional(),
        maxResults: z.int().min(1).max(200).exactOptional(),
        nextToken: z.string().exactOptional(),
        revisionId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Jobs: t.procedure
    .input(
      z.object({
        Details: z
          .object({
            ExportAssetToSignedUrl: z
              .intersection(
                ExportAssetToSignedUrlRequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to signed URL request.' }),
              )
              .exactOptional(),
            ExportAssetsToS3: z
              .intersection(
                ExportAssetsToS3RequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
              )
              .exactOptional(),
            ExportRevisionsToS3: z
              .intersection(
                ExportRevisionsToS3RequestDetailsSchema,
                z.any().meta({ description: 'Details about the export to Amazon S3 request.' }),
              )
              .exactOptional(),
            ImportAssetFromSignedUrl: z
              .intersection(
                ImportAssetFromSignedUrlRequestDetailsSchema,
                z.any().meta({ description: 'Details about the import from Amazon S3 request.' }),
              )
              .exactOptional(),
            ImportAssetsFromS3: z
              .intersection(
                ImportAssetsFromS3RequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description: 'Details about the import asset from API Gateway API request.',
                  }),
              )
              .exactOptional(),
            ImportAssetsFromRedshiftDataShares: z
              .intersection(
                ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description: 'Details from an import from Amazon Redshift datashare request.',
                  }),
              )
              .exactOptional(),
            ImportAssetFromApiGatewayApi: z
              .intersection(
                ImportAssetFromApiGatewayApiRequestDetailsSchema,
                z.any().meta({ description: 'Details about the import from signed URL request.' }),
              )
              .exactOptional(),
            CreateS3DataAccessFromS3Bucket: z
              .intersection(
                CreateS3DataAccessFromS3BucketRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Details of the request to create S3 data access from the Amazon S3 bucket.',
                  }),
              )
              .exactOptional(),
            ImportAssetsFromLakeFormationTagPolicy: z
              .intersection(
                ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The details for the request.' }),
        Type: z
          .enum([
            'IMPORT_ASSETS_FROM_S3',
            'IMPORT_ASSET_FROM_SIGNED_URL',
            'EXPORT_ASSETS_TO_S3',
            'EXPORT_ASSET_TO_SIGNED_URL',
            'EXPORT_REVISIONS_TO_S3',
            'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
            'IMPORT_ASSET_FROM_API_GATEWAY_API',
            'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
            'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
          ])
          .meta({ description: 'The type of job to be created.' }),
      }),
    )
    .output(CreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisions: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        maxResults: z.int().min(1).max(200).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDataSetRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSetsDataSetIdRevisions: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        Comment: z
          .string()
          .min(0)
          .max(16384)
          .meta({ description: 'An optional comment about the revision.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }))
    .output(GetAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(
      z.object({
        AssetId: z.string(),
        DataSetId: z.string(),
        RevisionId: z.string(),
        Name: z
          .string()
          .meta({
            description:
              'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
          }),
      }),
    )
    .output(UpdateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetId: t.procedure
    .input(z.object({ DataSetId: z.string() }))
    .output(GetDataSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetId: t.procedure.input(z.object({ DataSetId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DataSetsDataSetId: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        Description: z
          .string()
          .meta({ description: 'The description for the data set.' })
          .exactOptional(),
        Name: z.string().meta({ description: 'The name of the data set.' }).exactOptional(),
      }),
    )
    .output(UpdateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventActionsEventActionId: t.procedure
    .input(z.object({ EventActionId: z.string() }))
    .output(GetEventActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EventActionsEventActionId: t.procedure
    .input(z.object({ EventActionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EventActionsEventActionId: t.procedure
    .input(
      z.object({
        EventActionId: z.string(),
        Action: z
          .object({
            ExportRevisionToS3: z
              .intersection(
                AutoExportRevisionToS3RequestDetailsSchema,
                z
                  .any()
                  .meta({ description: 'Details for the export revision to Amazon S3 action.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'What occurs after a certain event.' })
          .exactOptional(),
      }),
    )
    .output(UpdateEventActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(z.object({ DataSetId: z.string(), RevisionId: z.string() }))
    .output(GetRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(z.object({ DataSetId: z.string(), RevisionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        RevisionId: z.string(),
        Comment: z
          .string()
          .min(0)
          .max(16384)
          .meta({ description: 'An optional comment about the revision.' })
          .exactOptional(),
        Finalized: z
          .boolean()
          .meta({
            description:
              "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssets: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        maxResults: z.int().min(1).max(200).exactOptional(),
        nextToken: z.string().exactOptional(),
        RevisionId: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRevisionAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSetsDataSetIdRevisionsRevisionIdRevoke: t.procedure
    .input(
      z.object({
        DataSetId: z.string(),
        RevisionId: z.string(),
        RevocationComment: z
          .string()
          .min(10)
          .max(512)
          .meta({
            description:
              'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          }),
      }),
    )
    .output(RevokeRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
