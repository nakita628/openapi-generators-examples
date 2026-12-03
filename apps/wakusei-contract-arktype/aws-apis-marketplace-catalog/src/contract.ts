import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        changeSetId: type('string')
          .and(/^[\w\-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        resourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        changeSetId: type('string')
          .and(/^[\w\-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        entityId: type('string')
          .and(/^[\w\-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        resourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        'FilterList?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe('An array of filter objects.'),
        'Sort?': type({
          'SortBy?': type(SortBySchema).and(
            type('unknown').describe(
              '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
            ),
          ),
          'SortOrder?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
            ),
          ),
        }).describe(
          'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        EntityType: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The type of entities to retrieve.'),
        'FilterList?': type(type(FilterSchema).array())
          .and(type('1 <= unknown[] <= 8'))
          .describe(
            'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
          ),
        'Sort?': type({
          'SortBy?': type(SortBySchema).and(
            type('unknown').describe(
              '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
            ),
          ),
          'SortOrder?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
            ),
          ),
        }).describe(
          'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
        ),
        'OwnershipType?': type("'SELF' | 'SHARED'").describe(''),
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
      type({
        ResourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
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
      type({
        ResourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
          ),
        Policy: type('string')
          .and(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10240 || ctx.mustBe('at most 10240 characters'),
          )
          .describe('The policy document to set; formatted in JSON.'),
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
      type({
        Catalog: type('string')
          .and(/^[a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          ),
        ChangeSet: type(type(ChangeSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('Array of <code>change</code> object.'),
        'ChangeSetName?': type('string')
          .and(/^[\w\s+=.:@-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[!-~]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A unique token to identify the request to ensure idempotency.'),
        'ChangeSetTags?': type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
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
      type({
        ResourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          ),
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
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
      type({
        ResourceArn: type('string')
          .and(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          ),
        TagKeys: type(type(TagKeySchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
          ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
