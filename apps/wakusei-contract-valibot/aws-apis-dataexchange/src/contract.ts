import { oc } from '@orpc/contract'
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
  ListTagsForResourceResponseSchema,
  RevisionPublishedSchema,
  RevokeRevisionResponseSchema,
  SendApiAssetResponseSchema,
  StartJobResponseSchema,
  StringSchema,
  UpdateAssetResponseSchema,
  UpdateDataSetResponseSchema,
  UpdateEventActionResponseSchema,
  UpdateRevisionResponseSchema,
} from './components'

export const contract = {
  getV1JobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/jobs/{JobId}',
      description: 'This operation returns information about a job.',
      successDescription: 'Success',
    })
    .input(v.object({ JobId: v.string() }))
    .output(GetJobResponseSchema),
  deleteV1JobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/v1/jobs/{JobId}',
      description:
        'This operation cancels a job. Jobs can be cancelled only when they are in the WAITING state.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ JobId: v.string() })),
  patchV1JobsJobId: oc
    .route({
      method: 'PATCH',
      path: '/v1/jobs/{JobId}',
      description: 'This operation starts a job.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ JobId: v.string() }))
    .output(StartJobResponseSchema),
  getV1DataSets: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets',
      description:
        'This operation lists your data sets. When listing by origin OWNED, results are sorted by CreatedAt in descending order. When listing by origin ENTITLED, there is no order and the maxResults parameter is ignored.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        nextToken: v.optional(v.string()),
        origin: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSetsResponseSchema),
  postV1DataSets: oc
    .route({
      method: 'POST',
      path: '/v1/data-sets',
      description: 'This operation creates a data set.',
      successStatus: 201,
      successDescription: 'Success',
    })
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
    .output(CreateDataSetResponseSchema),
  getV1EventActions: oc
    .route({
      method: 'GET',
      path: '/v1/event-actions',
      description: 'This operation lists your event actions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        eventSourceId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListEventActionsResponseSchema),
  postV1EventActions: oc
    .route({
      method: 'POST',
      path: '/v1/event-actions',
      description: 'This operation creates an event action.',
      successStatus: 201,
      successDescription: 'Success',
    })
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
    .output(CreateEventActionResponseSchema),
  getV1Jobs: oc
    .route({
      method: 'GET',
      path: '/v1/jobs',
      description: 'This operation lists your jobs sorted by CreatedAt in descending order.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        dataSetId: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        nextToken: v.optional(v.string()),
        revisionId: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1Jobs: oc
    .route({
      method: 'POST',
      path: '/v1/jobs',
      description: 'This operation creates a job.',
      successStatus: 201,
      successDescription: 'Success',
    })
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
    .output(CreateJobResponseSchema),
  getV1DataSetsDataSetIdRevisions: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets/{DataSetId}/revisions',
      description:
        "This operation lists a data set's revisions sorted by CreatedAt in descending order.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSetRevisionsResponseSchema),
  postV1DataSetsDataSetIdRevisions: oc
    .route({
      method: 'POST',
      path: '/v1/data-sets/{DataSetId}/revisions',
      description: 'This operation creates a revision for a data set.',
      successStatus: 201,
      successDescription: 'Success',
    })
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
    .output(CreateRevisionResponseSchema),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
      description: 'This operation returns information about an asset.',
      successDescription: 'Success',
    })
    .input(v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() }))
    .output(GetAssetResponseSchema),
  deleteV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
      description: 'This operation deletes an asset.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ AssetId: v.string(), DataSetId: v.string(), RevisionId: v.string() })),
  patchV1DataSetsDataSetIdRevisionsRevisionIdAssetsAssetId: oc
    .route({
      method: 'PATCH',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets/{AssetId}',
      description: 'This operation updates an asset.',
      successDescription: 'Success',
    })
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
    .output(UpdateAssetResponseSchema),
  getV1DataSetsDataSetId: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets/{DataSetId}',
      description: 'This operation returns information about a data set.',
      successDescription: 'Success',
    })
    .input(v.object({ DataSetId: v.string() }))
    .output(GetDataSetResponseSchema),
  deleteV1DataSetsDataSetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/data-sets/{DataSetId}',
      description: 'This operation deletes a data set.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ DataSetId: v.string() })),
  patchV1DataSetsDataSetId: oc
    .route({
      method: 'PATCH',
      path: '/v1/data-sets/{DataSetId}',
      description: 'This operation updates a data set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        Description: v.optional(
          v.pipe(v.string(), v.description('The description for the data set.')),
        ),
        Name: v.optional(v.pipe(v.string(), v.description('The name of the data set.'))),
      }),
    )
    .output(UpdateDataSetResponseSchema),
  getV1EventActionsEventActionId: oc
    .route({
      method: 'GET',
      path: '/v1/event-actions/{EventActionId}',
      description: 'This operation retrieves information about an event action.',
      successDescription: 'Success',
    })
    .input(v.object({ EventActionId: v.string() }))
    .output(GetEventActionResponseSchema),
  deleteV1EventActionsEventActionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/event-actions/{EventActionId}',
      description: 'This operation deletes the event action.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ EventActionId: v.string() })),
  patchV1EventActionsEventActionId: oc
    .route({
      method: 'PATCH',
      path: '/v1/event-actions/{EventActionId}',
      description: 'This operation updates the event action.',
      successDescription: 'Success',
    })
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
    .output(UpdateEventActionResponseSchema),
  getV1DataSetsDataSetIdRevisionsRevisionId: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
      description: 'This operation returns information about a revision.',
      successDescription: 'Success',
    })
    .input(v.object({ DataSetId: v.string(), RevisionId: v.string() }))
    .output(GetRevisionResponseSchema),
  deleteV1DataSetsDataSetIdRevisionsRevisionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
      description: 'This operation deletes a revision.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ DataSetId: v.string(), RevisionId: v.string() })),
  patchV1DataSetsDataSetIdRevisionsRevisionId: oc
    .route({
      method: 'PATCH',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}',
      description: 'This operation updates a revision.',
      successDescription: 'Success',
    })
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
    .output(UpdateRevisionResponseSchema),
  getV1DataSetsDataSetIdRevisionsRevisionIdAssets: oc
    .route({
      method: 'GET',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/assets',
      description:
        "This operation lists a revision's assets sorted alphabetically in descending order.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        RevisionId: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(200),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListRevisionAssetsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'This operation lists the tags on the resource.',
      successDescription: 'Success',
    })
    .input(v.object({ ResourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description: 'This operation tags a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('A label that consists of a customer-defined key and an optional value.'),
        ),
      }),
    ),
  postV1DataSetsDataSetIdRevisionsRevisionIdRevoke: oc
    .route({
      method: 'POST',
      path: '/v1/data-sets/{DataSetId}/revisions/{RevisionId}/revoke',
      description: "This operation revokes subscribers' access to a revision.",
      successDescription: 'Success',
    })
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
    .output(RevokeRevisionResponseSchema),
  postV1XAmznDataexchangeAssetIdXAmznDataexchangeDataSetIdXAmznDataexchangeRevisionId: oc
    .route({
      method: 'POST',
      path: '/v1#x-amzn-dataexchange-asset-id&x-amzn-dataexchange-data-set-id&x-amzn-dataexchange-revision-id',
      description:
        'This operation invokes an API Gateway API asset. The request is proxied to the provider’s API Gateway API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        QueryStringParameters: v.optional(v.record(v.string(), StringSchema)),
        Body: v.optional(v.pipe(v.string(), v.description('The request body.'))),
        'x-amzn-dataexchange-header-': v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'Any header value prefixed with x-amzn-dataexchange-header- will have that stripped before sending the Asset API request. Use this when you want to override a header that AWS Data Exchange uses. Alternatively, you can use the header without a prefix to the HTTP request.',
            ),
          ),
        ),
      }),
    )
    .output(SendApiAssetResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'This operation removes one or more tags from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
}
