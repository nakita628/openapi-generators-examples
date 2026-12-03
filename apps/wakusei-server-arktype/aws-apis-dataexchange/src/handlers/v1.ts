import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ JobId: type('string') }))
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
  .input(type({ JobId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1JobsJobId = os
  .route({
    method: 'PATCH',
    path: '/v1/jobs/{JobId}',
    description: 'This operation starts a job.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ JobId: type('string') }))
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'origin?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      AssetType: type(
        "'S3_SNAPSHOT' | 'REDSHIFT_DATA_SHARE' | 'API_GATEWAY_API' | 'S3_DATA_ACCESS' | 'LAKE_FORMATION_DATA_PERMISSION'",
      ).describe('The type of asset that is added to a data set.'),
      Description: type('string').describe(
        'A description for the data set. This value can be up to 16,348 characters long.',
      ),
      Name: type('string').describe('The name of the data set.'),
      'Tags?': type({ '[string]': StringSchema }).describe(
        'A data set tag is an optional label that you can assign to a data set when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      ),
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
    type({
      'eventSourceId?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Action: type({
        'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
          type('unknown').describe('Details for the export revision to Amazon S3 action.'),
        ),
      }).describe('What occurs after a certain event.'),
      Event: type({
        'RevisionPublished?': type(RevisionPublishedSchema).and(
          type('unknown').describe('What occurs to start the revision publish action.'),
        ),
      }).describe('What occurs to start an action.'),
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
    type({
      'dataSetId?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'revisionId?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Details: type({
        'ExportAssetToSignedUrl?': type(ExportAssetToSignedUrlRequestDetailsSchema).and(
          type('unknown').describe('Details about the export to signed URL request.'),
        ),
        'ExportAssetsToS3?': type(ExportAssetsToS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the export to Amazon S3 request.'),
        ),
        'ExportRevisionsToS3?': type(ExportRevisionsToS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the export to Amazon S3 request.'),
        ),
        'ImportAssetFromSignedUrl?': type(ImportAssetFromSignedUrlRequestDetailsSchema).and(
          type('unknown').describe('Details about the import from Amazon S3 request.'),
        ),
        'ImportAssetsFromS3?': type(ImportAssetsFromS3RequestDetailsSchema).and(
          type('unknown').describe('Details about the import asset from API Gateway API request.'),
        ),
        'ImportAssetsFromRedshiftDataShares?': type(
          ImportAssetsFromRedshiftDataSharesRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Details from an import from Amazon Redshift datashare request.',
          ),
        ),
        'ImportAssetFromApiGatewayApi?': type(ImportAssetFromApiGatewayApiRequestDetailsSchema).and(
          type('unknown').describe('Details about the import from signed URL request.'),
        ),
        'CreateS3DataAccessFromS3Bucket?': type(
          CreateS3DataAccessFromS3BucketRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Details of the request to create S3 data access from the Amazon S3 bucket.',
          ),
        ),
        'ImportAssetsFromLakeFormationTagPolicy?': type(
          ImportAssetsFromLakeFormationTagPolicyRequestDetailsSchema,
        ).and(
          type('unknown').describe(
            'Request details for the ImportAssetsFromLakeFormationTagPolicy job.',
          ),
        ),
      }).describe('The details for the request.'),
      Type: type(
        "'IMPORT_ASSETS_FROM_S3' | 'IMPORT_ASSET_FROM_SIGNED_URL' | 'EXPORT_ASSETS_TO_S3' | 'EXPORT_ASSET_TO_SIGNED_URL' | 'EXPORT_REVISIONS_TO_S3' | 'IMPORT_ASSETS_FROM_REDSHIFT_DATA_SHARES' | 'IMPORT_ASSET_FROM_API_GATEWAY_API' | 'CREATE_S3_DATA_ACCESS_FROM_S3_BUCKET' | 'IMPORT_ASSETS_FROM_LAKE_FORMATION_TAG_POLICY'",
      ).describe('The type of job to be created.'),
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
    type({
      DataSetId: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      DataSetId: type('string'),
      'Comment?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe('An optional comment about the revision.'),
      'Tags?': type({ '[string]': StringSchema }).describe(
        'A revision tag is an optional label that you can assign to a revision when you create it. Each tag consists of a key and an optional value, both of which you define. When you use tagging, you can also use tag-based access control in IAM policies to control access to these data sets and revisions.',
      ),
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
  .input(type({ AssetId: type('string'), DataSetId: type('string'), RevisionId: type('string') }))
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
  .input(type({ AssetId: type('string'), DataSetId: type('string'), RevisionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
    description: 'This operation updates an asset.',
    successDescription: 'Success',
  })
  .input(
    type({
      AssetId: type('string'),
      DataSetId: type('string'),
      RevisionId: type('string'),
      Name: type('string').describe(
        'The name of the asset. When importing from Amazon S3, the Amazon S3 object key is used as the asset name. When exporting to Amazon S3, the asset name is used as default target Amazon S3 object key. When importing from Amazon API Gateway API, the API name is used as the asset name. When importing from Amazon Redshift, the datashare name is used as the asset name. When importing from AWS Lake Formation, the static values of "Database(s) included in the LF-tag policy" or "Table(s) included in LF-tag policy" are used as the name.',
      ),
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
  .input(type({ DataSetId: type('string') }))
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
  .input(type({ DataSetId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}',
    description: 'This operation updates a data set.',
    successDescription: 'Success',
  })
  .input(
    type({
      DataSetId: type('string'),
      'Description?': type('string').describe('The description for the data set.'),
      'Name?': type('string').describe('The name of the data set.'),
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
  .input(type({ EventActionId: type('string') }))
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
  .input(type({ EventActionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1EventActionsEventActionId = os
  .route({
    method: 'PATCH',
    path: '/v1/event-actions/{EventActionId}',
    description: 'This operation updates the event action.',
    successDescription: 'Success',
  })
  .input(
    type({
      EventActionId: type('string'),
      'Action?': type({
        'ExportRevisionToS3?': type(AutoExportRevisionToS3RequestDetailsSchema).and(
          type('unknown').describe('Details for the export revision to Amazon S3 action.'),
        ),
      }).describe('What occurs after a certain event.'),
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
  .input(type({ DataSetId: type('string'), RevisionId: type('string') }))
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
  .input(type({ DataSetId: type('string'), RevisionId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1DataSetsDataSetIdRevisionsRevisionId = os
  .route({
    method: 'PATCH',
    path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
    description: 'This operation updates a revision.',
    successDescription: 'Success',
  })
  .input(
    type({
      DataSetId: type('string'),
      RevisionId: type('string'),
      'Comment?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))
        .describe('An optional comment about the revision.'),
      'Finalized?': type('boolean').describe(
        "Finalizing a revision tells AWS Data Exchange that your changes to the assets in the revision are complete. After it's in this read-only state, you can publish the revision to your products.",
      ),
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
    type({
      DataSetId: type('string'),
      RevisionId: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      DataSetId: type('string'),
      RevisionId: type('string'),
      RevocationComment: type('string')
        .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'A required comment to inform subscribers of the reason their access to the revision was revoked.',
        ),
    }),
  )
  .output(RevokeRevisionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
