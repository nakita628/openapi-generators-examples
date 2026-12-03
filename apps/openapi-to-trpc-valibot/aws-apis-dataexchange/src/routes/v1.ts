import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ JobId: v.string() }))
    .output(GetJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JobsJobId: t.procedure.input(v.object({ JobId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1JobsJobId: t.procedure
    .input(v.object({ JobId: v.string() }))
    .output(StartJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSets: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
          nextToken: v.string(),
          origin: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListDataSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSets: t.procedure
    .input(
      v.object({
        AssetType: v.pipe(
          v.picklist([
            'S3_SNAPSHOT',
            'REDSHIFT_DATA_SHARE',
            'API_GATEWAY_API',
            'S3_DATA_ACCESS',
            'LAKE_FORMATION_DATA_PERMISSION',
          ]),
          v.description('The type of asset that is added to a data set.'),
        ),
        Description: v.pipe(
          v.string(),
          v.description(
            'A description for the data set. This value can be up to 16,348 characters long.',
          ),
        ),
        Name: v.pipe(v.string(), v.description('The name of the data set.')),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventActions: t.procedure
    .input(
      v.partial(
        v.object({
          eventSourceId: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListEventActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EventActions: t.procedure
    .input(
      v.object({
        Action: v.pipe(
          v.partial(
            v.object({
              ExportRevisionToS3: v.intersect([
                AutoExportRevisionToS3RequestDetailsSchema,
                v.pipe(
                  v.any(),
                  v.description('Details for the export revision to Amazon S3 action.'),
                ),
              ]),
            }),
          ),
          v.description('What occurs after a certain event.'),
        ),
        Event: v.pipe(
          v.partial(
            v.object({
              RevisionPublished: v.intersect([
                RevisionPublishedSchema,
                v.pipe(v.any(), v.description('What occurs to start the revision publish action.')),
              ]),
            }),
          ),
          v.description('What occurs to start an action.'),
        ),
      }),
    )
    .output(CreateEventActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Jobs: t.procedure
    .input(
      v.partial(
        v.object({
          dataSetId: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
          nextToken: v.string(),
          revisionId: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Jobs: t.procedure
    .input(
      v.object({
        Details: v.pipe(
          v.partial(
            v.object({
              ExportAssetToSignedUrl: v.intersect([
                ExportAssetToSignedUrlRequestDetailsSchema,
                v.pipe(v.any(), v.description('Details about the export to signed URL request.')),
              ]),
              ExportAssetsToS3: v.intersect([
                ExportAssetsToS3RequestDetailsSchema,
                v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
              ]),
              ExportRevisionsToS3: v.intersect([
                ExportRevisionsToS3RequestDetailsSchema,
                v.pipe(v.any(), v.description('Details about the export to Amazon S3 request.')),
              ]),
              ImportAssetFromSignedUrl: v.intersect([
                ImportAssetFromSignedUrlRequestDetailsSchema,
                v.pipe(v.any(), v.description('Details about the import from Amazon S3 request.')),
              ]),
              ImportAssetsFromS3: v.intersect([
                ImportAssetsFromS3RequestDetailsSchema,
                v.pipe(
                  v.any(),
                  v.description('Details about the import asset from API Gateway API request.'),
                ),
              ]),
              ImportAssetsFromRedshiftDataShares: v.intersect([
                ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
                v.pipe(
                  v.any(),
                  v.description('Details from an import from Amazon Redshift datashare request.'),
                ),
              ]),
              ImportAssetFromApiGatewayApi: v.intersect([
                ImportAssetFromApiGatewayApiRequestDetailsSchema,
                v.pipe(v.any(), v.description('Details about the import from signed URL request.')),
              ]),
              CreateS3DataAccessFromS3Bucket: v.intersect([
                CreateS3DataAccessFromS3BucketRequestDetailsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Details of the request to create S3 data access from the Amazon S3 bucket.',
                  ),
                ),
              ]),
              ImportAssetsFromLakeFormationTagPolicy: v.intersect([
                ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The details for the request.'),
        ),
        Type: v.pipe(
          v.picklist([
            'IMPORT_ASSETS_FROM_S3',
            'IMPORT_ASSET_FROM_SIGNED_URL',
            'EXPORT_ASSETS_TO_S3',
            'EXPORT_ASSET_TO_SIGNED_URL',
            'EXPORT_REVISIONS_TO_S3',
            'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES',
            'IMPORT_ASSET_FROM_API_GATEWAY_API',
            'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET',
            'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY',
          ]),
          v.description('The type of job to be created.'),
        ),
      }),
    )
    .output(CreateJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisions: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSetRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSetsDataSetIdRevisions: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        Comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
            v.description('An optional comment about the revision.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
            ),
          ),
        ),
      }),
    )
    .output(CreateRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }))
    .output(GetAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: t.procedure
    .input(
      v.object({
        AssetId: v.string(),
        DataSetId: v.string(),
        RevisionId: v.string(),
        Name: v.pipe(
          v.string(),
          v.description(
            'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
          ),
        ),
      }),
    )
    .output(UpdateAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetId: t.procedure
    .input(v.object({ DataSetId: v.string() }))
    .output(GetDataSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetId: t.procedure.input(v.object({ DataSetId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DataSetsDataSetId: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        Description: v.optional(
          v.pipe(v.string(), v.description('The description for the data set.')),
        ),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the data set.'))),
      }),
    )
    .output(UpdateDataSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventActionsEventActionId: t.procedure
    .input(v.object({ EventActionId: v.string() }))
    .output(GetEventActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EventActionsEventActionId: t.procedure
    .input(v.object({ EventActionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1EventActionsEventActionId: t.procedure
    .input(
      v.object({
        EventActionId: v.string(),
        Action: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ExportRevisionToS3: v.intersect([
                  AutoExportRevisionToS3RequestDetailsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Details for the export revision to Amazon S3 action.'),
                  ),
                ]),
              }),
            ),
            v.description('What occurs after a certain event.'),
          ),
        ),
      }),
    )
    .output(UpdateEventActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(v.object({ DataSetId: v.string(), RevisionId: v.string() }))
    .output(GetRevisionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(v.object({ DataSetId: v.string(), RevisionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DataSetsDataSetIdRevisionsRevisionId: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        RevisionId: v.string(),
        Comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
            v.description('An optional comment about the revision.'),
          ),
        ),
        Finalized: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssets: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        nextToken: v.optional(v.string()),
        RevisionId: v.string(),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRevisionAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataSetsDataSetIdRevisionsRevisionIdRevoke: t.procedure
    .input(
      v.object({
        DataSetId: v.string(),
        RevisionId: v.string(),
        RevocationComment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(512)),
          v.description(
            'A required comment to inform subscribers of the reason their access to the revision was revoked.',
          ),
        ),
      }),
    )
    .output(RevokeRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
