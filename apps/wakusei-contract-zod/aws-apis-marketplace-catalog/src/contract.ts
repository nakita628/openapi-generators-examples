import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64),
        changeSetId: z
          .string()
          .regex(/^[\w\-]+$/)
          .min(1)
          .max(255),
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
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255),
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
      z.object({
        catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64),
        changeSetId: z
          .string()
          .regex(/^[\w\-]+$/)
          .min(1)
          .max(255),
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
      z.object({
        catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64),
        entityId: z
          .string()
          .regex(/^[\w\-]+$/)
          .min(1)
          .max(255),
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
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
        FilterList: z
          .array(FilterSchema)
          .min(1)
          .max(8)
          .meta({ description: 'An array of filter objects.' })
          .exactOptional(),
        Sort: z
          .object({
            SortBy: z
              .intersection(
                SortBySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  }),
              )
              .exactOptional(),
            SortOrder: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          })
          .exactOptional(),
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
        EntityType: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The type of entities to retrieve.' }),
        FilterList: z
          .array(FilterSchema)
          .min(1)
          .max(8)
          .meta({
            description:
              'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
          })
          .exactOptional(),
        Sort: z
          .object({
            SortBy: z
              .intersection(
                SortBySchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  }),
              )
              .exactOptional(),
            SortOrder: z
              .intersection(
                SortOrderSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          })
          .exactOptional(),
        OwnershipType: z.enum(['SELF', 'SHARED']).meta({ description: '' }).exactOptional(),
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
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
          }),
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
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
          }),
        Policy: z
          .string()
          .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
          .min(1)
          .max(10240)
          .meta({ description: 'The policy document to set; formatted in JSON.' }),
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
      z.object({
        Catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
        ChangeSet: z
          .array(ChangeSchema)
          .min(1)
          .max(20)
          .meta({ description: 'Array of <code>change</code> object.' }),
        ChangeSetName: z
          .string()
          .regex(/^[\w\s+=.:@-]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(64)
          .meta({ description: 'A unique token to identify the request to ensure idempotency.' })
          .exactOptional(),
        ChangeSetTags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
          })
          .exactOptional(),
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
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          }),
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
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          }),
        TagKeys: z
          .array(TagKeySchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
          }),
      }),
    )
    .output(UntagResourceResponseSchema),
}
