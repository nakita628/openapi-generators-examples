import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CancelChangeSetResponseSchema,
  ChangeSchema,
  DeleteResourcePolicyResponseSchema,
  DescribeChangeSetResponseSchema,
  DescribeEntityResponseSchema,
  FilterSchema,
  GetResourcePolicyResponseSchema,
  ListChangeSetsResponseSchema,
  ListEntitiesResponseSchema,
  ListTagsForResourceResponseSchema,
  PutResourcePolicyResponseSchema,
  SortBySchema,
  SortOrderSchema,
  StartChangeSetResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  patchCancelChangeSetCatalogChangeSetId: oc
    .route({
      method: 'PATCH',
      path: '/CancelChangeSet#catalog&changeSetId',
      description:
        'Used to cancel an open change request. Must be sent before the status of the request changes to <code>APPLYING</code>, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        catalog: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        changeSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(CancelChangeSetResponseSchema),
  deleteDeleteResourcePolicyResourceArn: oc
    .route({
      method: 'DELETE',
      path: '/DeleteResourcePolicy#resourceArn',
      description:
        'Deletes a resource-based policy on an Entity that is identified by its resource ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema),
  getDescribeChangeSetCatalogChangeSetId: oc
    .route({
      method: 'GET',
      path: '/DescribeChangeSet#catalog&changeSetId',
      description: 'Provides information about a given change set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        catalog: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        changeSetId: v.pipe(
          v.string(),
          v.regex(/^[\w\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeChangeSetResponseSchema),
  getDescribeEntityCatalogEntityId: oc
    .route({
      method: 'GET',
      path: '/DescribeEntity#catalog&entityId',
      description: 'Returns the metadata and content of the entity.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        catalog: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        entityId: v.pipe(
          v.string(),
          v.regex(/^[\w\-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DescribeEntityResponseSchema),
  getGetResourcePolicyResourceArn: oc
    .route({
      method: 'GET',
      path: '/GetResourcePolicy#resourceArn',
      description:
        'Gets a resource-based policy of an Entity that is identified by its resource ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetResourcePolicyResponseSchema),
  postListChangeSets: oc
    .route({
      method: 'POST',
      path: '/ListChangeSets',
      description:
        '<p>Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of <code>entityId</code>, <code>ChangeSetName</code>, and status. If you provide more than one filter, the API operation applies a logical AND between the filters.</p> <p>You can describe a change during the 60-day request history retention period for API calls.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Catalog: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        ),
        FilterList: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
            v.description('An array of filter objects.'),
          ),
        ),
        Sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SortBy: v.intersect([
                  SortBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                    ),
                  ),
                ]),
                SortOrder: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
            ),
          ),
        ),
      }),
    )
    .output(ListChangeSetsResponseSchema),
  postListEntities: oc
    .route({
      method: 'POST',
      path: '/ListEntities',
      description: 'Provides the list of entities of a given type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Catalog: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        ),
        EntityType: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The type of entities to retrieve.'),
        ),
        FilterList: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
            ),
          ),
        ),
        Sort: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SortBy: v.intersect([
                  SortBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                    ),
                  ),
                ]),
                SortOrder: v.intersect([
                  SortOrderSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
            ),
          ),
        ),
        OwnershipType: v.optional(v.pipe(v.picklist(['SELF', 'SHARED']), v.description(''))),
      }),
    )
    .output(ListEntitiesResponseSchema),
  postListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/ListTagsForResource',
      description:
        'Lists all tags that have been added to a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postPutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/PutResourcePolicy',
      description:
        'Attaches a resource-based policy to an Entity. Examples of an entity include: <code>AmiProduct</code> and <code>ContainerProduct</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
          ),
        ),
        Policy: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(10240),
          ),
          v.description('The policy document to set; formatted in JSON.'),
        ),
      }),
    )
    .output(PutResourcePolicyResponseSchema),
  postStartChangeSet: oc
    .route({
      method: 'POST',
      path: '/StartChangeSet',
      description:
        '<p>Allows you to request changes for your entities. Within a single <code>ChangeSet</code>, you can\'t start the same change type against the same entity multiple times. Additionally, when a <code>ChangeSet</code> is running, all the entities targeted by the different changes are locked until the change set has completed (either succeeded, cancelled, or failed). If you try to start a change set containing a change against an entity that is already locked, you will receive a <code>ResourceInUseException</code> error.</p> <p>For example, you can\'t start the <code>ChangeSet</code> described in the <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/API_StartChangeSet.html#API_StartChangeSet_Examples">example</a> later in this topic because it contains two changes to run the same change type (<code>AddRevisions</code>) against the same entity (<code>entity-id@1</code>).</p> <p>For more information about working with change sets, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets"> Working with change sets</a>. For information on change types for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Als, for more information on change types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Catalog: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        ),
        ChangeSet: v.pipe(
          v.pipe(v.array(ChangeSchema), v.minLength(1), v.maxLength(20)),
          v.description('Array of <code>change</code> object.'),
        ),
        ChangeSetName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\w\s+=.:@-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(100),
            ),
            v.description(
              'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('A unique token to identify the request to ensure idempotency.'),
          ),
        ),
        ChangeSetTags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
            ),
          ),
        ),
      }),
    )
    .output(StartChangeSetResponseSchema),
  postTagResource: oc
    .route({
      method: 'POST',
      path: '/TagResource',
      description:
        'Tags a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          ),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postUntagResource: oc
    .route({
      method: 'POST',
      path: '/UntagResource',
      description:
        'Removes a tag or list of tags from a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          ),
        ),
        TagKeys: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
          ),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
