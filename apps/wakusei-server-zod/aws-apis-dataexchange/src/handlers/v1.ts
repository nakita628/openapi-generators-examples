import { os } from '@orpc/server'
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

export const getV1JobsJobId = os
  .route({
    method: 'GET',
    path: '/v1/jobs/{JobId}',
    description: 'This operation returns information about a job.',
    successDescription: 'Success',
  })
  .input(z.object({ JobId: z.string() }))
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1JobsJobId = os
  .route({
    method: 'DELETE',
    path: '/v1/jobs/{JobId}',
    description:
      'This operation cancels a job. Jobs can be cancelled only when they are in the WAITING state.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ JobId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1JobsJobId = os
  .route({
    method: 'PATCH',
    path: '/v1/jobs/{JobId}',
    description: 'This operation starts a job.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(z.object({ JobId: z.string() }))
  .output(StartJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSets = os
  .route({
    method: 'GET',
    path: '/v1/data-sets',
    description:
      'This operation lists your data sets. When listing by origin OWNED, results are sorted by CreatedAt in descending order. When listing by origin ENTITLED, there is no order and the maxResults parameter is ignored.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      origin: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListDataSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataSets = os
  .route({
    method: 'POST',
    path: '/v1/data-sets',
    description: 'This operation creates a data set.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventActions = os
  .route({
    method: 'GET',
    path: '/v1/event-actions',
    description: 'This operation lists your event actions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventSourceId: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListEventActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1EventActions = os
  .route({
    method: 'POST',
    path: '/v1/event-actions',
    description: 'This operation creates an event action.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z
        .object({
          ExportRevisionToS3: z
            .intersection(
              AutoExportRevisionToS3RequestDetailsSchema,
              z.any().meta({ description: 'Details for the export revision to Amazon S3 action.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Jobs = os
  .route({
    method: 'GET',
    path: '/v1/jobs',
    description: 'This operation lists your jobs sorted by CreatedAt in descending order.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      dataSetId: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      revisionId: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Jobs = os
  .route({
    method: 'POST',
    path: '/v1/jobs',
    description: 'This operation creates a job.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSetsDataSetIdRevisions = os
  .route({
    method: 'GET',
    path: '/v1/data-sets/{DataSetId}/revisions',
    description:
      "This operation lists a data set's revisions sorted by CreatedAt in descending order.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataSetId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListDataSetRevisionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataSetsDataSetIdRevisions = os
  .route({
    method: 'POST',
    path: '/v1/data-sets/{DataSetId}/revisions',
    description: 'This operation creates a revision for a data set.',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    description: 'This operation returns information about an asset.',
    successDescription: 'Success',
  })
  .input(z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }))
  .output(GetAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    description: 'This operation deletes an asset.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ AssetId: z.string(), DataSetId: z.string(), RevisionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    description: 'This operation updates an asset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSetsDataSetId = os
  .route({
    method: 'GET',
    path: '/v1/data-sets/{DataSetId}',
    description: 'This operation returns information about a data set.',
    successDescription: 'Success',
  })
  .input(z.object({ DataSetId: z.string() }))
  .output(GetDataSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DataSetsDataSetId = os
  .route({
    method: 'DELETE',
    path: '/v1/data-sets/{DataSetId}',
    description: 'This operation deletes a data set.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ DataSetId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}',
    description: 'This operation updates a data set.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1EventActionsEventActionId = os
  .route({
    method: 'GET',
    path: '/v1/event-actions/{EventActionId}',
    description: 'This operation retrieves information about an event action.',
    successDescription: 'Success',
  })
  .input(z.object({ EventActionId: z.string() }))
  .output(GetEventActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1EventActionsEventActionId = os
  .route({
    method: 'DELETE',
    path: '/v1/event-actions/{EventActionId}',
    description: 'This operation deletes the event action.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ EventActionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1EventActionsEventActionId = os
  .route({
    method: 'PATCH',
    path: '/v1/event-actions/{EventActionId}',
    description: 'This operation updates the event action.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EventActionId: z.string(),
      Action: z
        .object({
          ExportRevisionToS3: z
            .intersection(
              AutoExportRevisionToS3RequestDetailsSchema,
              z.any().meta({ description: 'Details for the export revision to Amazon S3 action.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'What occurs after a certain event.' })
        .exactOptional(),
    }),
  )
  .output(UpdateEventActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSetsDataSetIdRevisionsRevisionId = os
  .route({
    method: 'GET',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
    description: 'This operation returns information about a revision.',
    successDescription: 'Success',
  })
  .input(z.object({ DataSetId: z.string(), RevisionId: z.string() }))
  .output(GetRevisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1DataSetsDataSetIdRevisionsRevisionId = os
  .route({
    method: 'DELETE',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
    description: 'This operation deletes a revision.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ DataSetId: z.string(), RevisionId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetIdRevisionsRevisionId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
    description: 'This operation updates a revision.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DataSetsDataSetIdRevisionsRevisionIdAssets = os
  .route({
    method: 'GET',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets',
    description:
      "This operation lists a revision's assets sorted alphabetically in descending order.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataSetId: z.string(),
      RevisionId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListRevisionAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DataSetsDataSetIdRevisionsRevisionIdRevoke = os
  .route({
    method: 'POST',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/revoke',
    description: "This operation revokes subscribers' access to a revision.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
