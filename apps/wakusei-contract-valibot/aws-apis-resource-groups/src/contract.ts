import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateGroupOutputSchema,
  DeleteGroupOutputSchema,
  GetAccountSettingsOutputSchema,
  GetGroupConfigurationOutputSchema,
  GetGroupOutputSchema,
  GetGroupQueryOutputSchema,
  GetTagsOutputSchema,
  GroupConfigurationItemSchema,
  GroupFilterSchema,
  GroupResourcesOutputSchema,
  ListGroupResourcesOutputSchema,
  ListGroupsOutputSchema,
  PutGroupConfigurationOutputSchema,
  QuerySchema,
  QueryTypeSchema,
  ResourceArnSchema,
  ResourceFilterSchema,
  SearchResourcesOutputSchema,
  TagKeySchema,
  TagOutputSchema,
  TagValueSchema,
  UngroupResourcesOutputSchema,
  UntagOutputSchema,
  UpdateAccountSettingsOutputSchema,
  UpdateGroupOutputSchema,
  UpdateGroupQueryOutputSchema,
} from './components'

export const contract = {
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      description:
        '<p>Creates a resource group with the specified name and description. You can optionally include either a resource query or a service configuration. For more information about constructing a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/getting_started-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i>. For more information about service-linked groups and service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:CreateGroup</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\.-]+/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description(
            "The name of the group, which is the identifier of the group in other operations. You can't change the name of a resource group after you create it. A resource group name can consist of letters, numbers, hyphens, periods, and underscores. The name cannot start with <code>AWS</code> or <code>aws</code>; these are reserved. A resource group name must be unique within each Amazon Web Services Region in your Amazon Web Services account.",
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\sa-zA-Z0-9_\.-]*/), v.maxCodePoints(1024)),
            v.description(
              'The description of the resource group. Descriptions can consist of letters, numbers, hyphens, underscores, periods, and spaces.',
            ),
          ),
        ),
        ResourceQuery: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Type: v.intersect([
                  QueryTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
                    ),
                  ),
                ]),
                Query: v.intersect([
                  QuerySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags to add to the group. A tag is key-value pair string.'),
          ),
        ),
        Configuration: v.optional(
          v.pipe(
            v.pipe(v.array(GroupConfigurationItemSchema), v.maxLength(2)),
            v.description(
              '<p>A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements. For details about the syntax of service configurations, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreateGroupOutputSchema),
  postDeleteGroup: oc
    .route({
      method: 'POST',
      path: '/delete-group',
      description:
        '<p>Deletes the specified resource group. Deleting a resource group does not delete any resources that are members of the group; it only deletes the group structure.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:DeleteGroup</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
          ),
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to delete.'),
          ),
        }),
      ),
    )
    .output(DeleteGroupOutputSchema),
  postGetAccountSettings: oc
    .route({
      method: 'POST',
      path: '/get-account-settings',
      description: 'Retrieves the current status of optional features in Resource Groups.',
      successDescription: 'Success',
    })
    .output(GetAccountSettingsOutputSchema),
  postGetGroup: oc
    .route({
      method: 'POST',
      path: '/get-group',
      description:
        '<p>Returns information about a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroup</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Deprecated - don't use this parameter. Use <code>Group</code> instead."),
          ),
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to retrieve.'),
          ),
        }),
      ),
    )
    .output(GetGroupOutputSchema),
  postGetGroupConfiguration: oc
    .route({
      method: 'POST',
      path: '/get-group-configuration',
      description:
        '<p>Retrieves the service configuration associated with the specified resource group. For details about the service configuration syntax, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupConfiguration</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description(
              'The name or the ARN of the resource group for which you want to retrive the service configuration.',
            ),
          ),
        }),
      ),
    )
    .output(GetGroupConfigurationOutputSchema),
  postGetGroupQuery: oc
    .route({
      method: 'POST',
      path: '/get-group-query',
      description:
        '<p>Retrieves the resource query associated with the specified resource group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetGroupQuery</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Don't use this parameter. Use <code>Group</code> instead."),
          ),
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to query.'),
          ),
        }),
      ),
    )
    .output(GetGroupQueryOutputSchema),
  getResourcesArnTags: oc
    .route({
      method: 'GET',
      path: '/resources/{Arn}/tags',
      description:
        '<p>Returns a list of tags that are associated with a resource group, specified by an ARN.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GetTags</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.pipe(
          v.string(),
          v.regex(
            /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(12),
          v.maxCodePoints(1600),
        ),
      }),
    )
    .output(GetTagsOutputSchema),
  putResourcesArnTags: oc
    .route({
      method: 'PUT',
      path: '/resources/{Arn}/tags',
      description:
        '<p>Adds tags to a resource group with the specified ARN. Existing tags on a resource group are not changed if they are not specified in the request parameters.</p> <important> <p>Do not store personally identifiable information (PII) or other confidential or sensitive information in tags. We use tags to provide you with billing and administration services. Tags are not intended to be used for private or sensitive data.</p> </important> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:Tag</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.pipe(
          v.string(),
          v.regex(
            /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(12),
          v.maxCodePoints(1600),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags to add to the specified resource group. A tag is a string-to-string map of key-value pairs.',
          ),
        ),
      }),
    )
    .output(TagOutputSchema),
  patchResourcesArnTags: oc
    .route({
      method: 'PATCH',
      path: '/resources/{Arn}/tags',
      description:
        '<p>Deletes tags from a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:Untag</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.pipe(
          v.string(),
          v.regex(
            /arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/[a-zA-Z0-9_\.-]{1,300}/,
          ),
          v.minCodePoints(12),
          v.maxCodePoints(1600),
        ),
        Keys: v.pipe(v.array(TagKeySchema), v.description('The keys of the tags to be removed.')),
      }),
    )
    .output(UntagOutputSchema),
  postGroupResources: oc
    .route({
      method: 'POST',
      path: '/group-resources',
      description:
        "<p>Adds the specified resources to the specified group.</p> <important> <p>You can use this operation with only resource groups that are configured with the following types:</p> <ul> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> </ul> <p>Other resource group type and resource types aren't currently supported by this operation.</p> </important> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:GroupResources</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Group: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description('The name or the ARN of the resource group to add resources to.'),
        ),
        ResourceArns: v.pipe(
          v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
          v.description('The list of ARNs of the resources to be added to the group. '),
        ),
      }),
    )
    .output(GroupResourcesOutputSchema),
  postListGroupResources: oc
    .route({
      method: 'POST',
      path: '/list-group-resources',
      description:
        '<p>Returns a list of ARNs of the resources that are members of a specified resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:ListGroupResources</code> </p> </li> <li> <p> <code>cloudformation:DescribeStacks</code> </p> </li> <li> <p> <code>cloudformation:ListStackResources</code> </p> </li> <li> <p> <code>tag:GetResources</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        GroupName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description(
              "<important> <p> <i> <b>Deprecated - don't use this parameter. Use the <code>Group</code> request field instead.</b> </i> </p> </important>",
            ),
          ),
        ),
        Group: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group'),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.array(ResourceFilterSchema),
            v.description(
              "<p>Filters, formatted as <a>ResourceFilter</a> objects, that you want to apply to a <code>ListGroupResources</code> operation. Filters the results to include only those of the specified resource types.</p> <ul> <li> <p> <code>resource-type</code> - Filter resources by their type. Specify up to five resource types in the format <code>AWS::ServiceCode::ResourceType</code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>. </p> </li> </ul> <p>When you specify a <code>resource-type</code> filter for <code>ListGroupResources</code>, Resource Groups validates your filter resource types against the types that are defined in the query associated with the group. For example, if a group contains only S3 buckets because its query specifies only that resource type, but your <code>resource-type</code> filter includes EC2 instances, AWS Resource Groups does not filter for EC2 instances. In this case, a <code>ListGroupResources</code> request returns a <code>BadRequestException</code> error with a message similar to the following:</p> <p> <code>The resource types specified as filters in the request are not valid.</code> </p> <p>The error includes a list of resource types that failed the validation because they are not part of the query associated with the group. This validation doesn't occur when the group query specifies <code>AWS::AllSupported</code>, because a group based on such a query can contain any of the allowed resource types for the query type (tag-based or Amazon CloudFront stack-based queries).</p>",
            ),
          ),
        ),
      }),
    )
    .output(ListGroupResourcesOutputSchema),
  postGroupsList: oc
    .route({
      method: 'POST',
      path: '/groups-list',
      description:
        '<p>Returns a list of existing Resource Groups in your account.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:ListGroups</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9+\/]*={0,2}$/),
            v.minCodePoints(0),
            v.maxCodePoints(8192),
          ),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.array(GroupFilterSchema),
            v.description(
              '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(ListGroupsOutputSchema),
  postPutGroupConfiguration: oc
    .route({
      method: 'POST',
      path: '/put-group-configuration',
      description:
        '<p>Attaches a service configuration to the specified group. This occurs asynchronously, and can take time to complete. You can use <a>GetGroupConfiguration</a> to check the status of the update.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:PutGroupConfiguration</code> </p> </li> </ul>',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description(
              'The name or ARN of the resource group with the configuration that you want to update.',
            ),
          ),
          Configuration: v.pipe(
            v.pipe(v.array(GroupConfigurationItemSchema), v.maxLength(2)),
            v.description(
              '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
            ),
          ),
        }),
      ),
    )
    .output(PutGroupConfigurationOutputSchema),
  postResourcesSearch: oc
    .route({
      method: 'POST',
      path: '/resources/search',
      description:
        '<p>Returns a list of Amazon Web Services resource identifiers that matches the specified query. The query uses the same format as a resource query in a <a>CreateGroup</a> or <a>UpdateGroupQuery</a> operation.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:SearchResources</code> </p> </li> <li> <p> <code>cloudformation:DescribeStacks</code> </p> </li> <li> <p> <code>cloudformation:ListStackResources</code> </p> </li> <li> <p> <code>tag:GetResources</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceQuery: v.pipe(
          v.partial(
            v.object({
              Type: v.intersect([
                QueryTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
                  ),
                ),
              ]),
              Query: v.intersect([
                QuerySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
          ),
        ),
      }),
    )
    .output(SearchResourcesOutputSchema),
  postUngroupResources: oc
    .route({
      method: 'POST',
      path: '/ungroup-resources',
      description:
        "<p>Removes the specified resources from the specified group. This operation works only with static groups that you populated using the <a>GroupResources</a> operation. It doesn't work with any resource groups that are automatically populated by tag-based or CloudFormation stack-based queries.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UngroupResources</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Group: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
          v.description(
            'The name or the ARN of the resource group from which to remove the resources.',
          ),
        ),
        ResourceArns: v.pipe(
          v.pipe(v.array(ResourceArnSchema), v.minLength(1), v.maxLength(10)),
          v.description('The ARNs of the resources to be removed from the group.'),
        ),
      }),
    )
    .output(UngroupResourcesOutputSchema),
  postUpdateAccountSettings: oc
    .route({
      method: 'POST',
      path: '/update-account-settings',
      description:
        '<p>Turns on or turns off optional features in Resource Groups.</p> <p>The preceding example shows that the request to turn on group lifecycle events is <code>IN_PROGRESS</code>. You can call the <a>GetAccountSettings</a> operation to check for completion by looking for <code>GroupLifecycleEventsStatus</code> to change to <code>ACTIVE</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupLifecycleEventsDesiredStatus: v.pipe(
            v.picklist(['ACTIVE', 'INACTIVE']),
            v.description(
              'Specifies whether you want to turn <a href="https://docs.aws.amazon.com/ARG/latest/userguide/monitor-groups.html">group lifecycle events</a> on or off.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateAccountSettingsOutputSchema),
  postUpdateGroup: oc
    .route({
      method: 'POST',
      path: '/update-group',
      description:
        '<p>Updates the description for an existing group. You cannot update the name of a resource group.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroup</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          GroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Don't use this parameter. Use <code>Group</code> instead."),
          ),
          Group: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to modify.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.regex(/[\sa-zA-Z0-9_\.-]*/), v.maxCodePoints(1024)),
            v.description(
              'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateGroupOutputSchema),
  postUpdateGroupQuery: oc
    .route({
      method: 'POST',
      path: '/update-group-query',
      description:
        '<p>Updates the resource query of a group. For more information about resource queries, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html#gettingstarted-query-cli-tag">Create a tag-based group in Resource Groups</a>.</p> <p> <b>Minimum permissions</b> </p> <p>To run this command, you must have the following permissions:</p> <ul> <li> <p> <code>resource-groups:UpdateGroupQuery</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_\.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(300),
            ),
            v.description("Don't use this parameter. Use <code>Group</code> instead."),
          ),
        ),
        Group: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1600),
            ),
            v.description('The name or the ARN of the resource group to query.'),
          ),
        ),
        ResourceQuery: v.pipe(
          v.partial(
            v.object({
              Type: v.intersect([
                QueryTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of the query to perform. This can have one of two values:</p> <ul> <li> <p> <i> <code>CLOUDFORMATION_STACK_1_0:</code> </i> Specifies that you want the group to contain the members of an CloudFormation stack. The <code>Query</code> contains a <code>StackIdentifier</code> element with an ARN for a CloudFormation stack.</p> </li> <li> <p> <i> <code>TAG_FILTERS_1_0:</code> </i> Specifies that you want the group to include resource that have tags that match the query. </p> </li> </ul>',
                  ),
                ),
              ]),
              Query: v.intersect([
                QuerySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The query that defines a group or a search. The contents depends on the value of the <code>Type</code> element.</p> <ul> <li> <p> <code>ResourceTypeFilters</code> – Applies to all <code>ResourceQuery</code> objects of either <code>Type</code>. This element contains one of the following two items:</p> <ul> <li> <p>The value <code>AWS::AllSupported</code>. This causes the ResourceQuery to match resources of any resource type that also match the query.</p> </li> <li> <p>A list (a JSON array) of resource type identifiers that limit the query to only resources of the specified types. For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>.</p> </li> </ul> <p>Example: <code>"ResourceTypeFilters": ["AWS::AllSupported"]</code> or <code>"ResourceTypeFilters": ["AWS::EC2::Instance", "AWS::S3::Bucket"]</code> </p> </li> <li> <p> <code>TagFilters</code> – applicable only if <code>Type</code> = <code>TAG_FILTERS_1_0</code>. The <code>Query</code> contains a JSON string that represents a collection of simple tag filters. The JSON string uses a syntax similar to the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html">GetResources</a> </code> operation, but uses only the <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-ResourceTypeFilters"> ResourceTypeFilters</a> </code> and <code> <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/API_GetResources.html#resourcegrouptagging-GetResources-request-TagFiltersTagFilters">TagFilters</a> </code> fields. If you specify more than one tag key, only resources that match all tag keys, and at least one value of each specified tag key, are returned in your query. If you specify more than one value for a tag key, a resource matches the filter if it has a tag key value that matches <i>any</i> of the specified values.</p> <p>For example, consider the following sample query for resources that have two tags, <code>Stage</code> and <code>Version</code>, with two values each:</p> <p> <code>[{"Stage":["Test","Deploy"]},{"Version":["1","2"]}]</code> </p> <p>The results of this resource query could include the following.</p> <ul> <li> <p>An Amazon EC2 instance that has the following two tags: <code>{"Stage":"Deploy"}</code>, and <code>{"Version":"2"}</code> </p> </li> <li> <p>An S3 bucket that has the following two tags: <code>{"Stage":"Test"}</code>, and <code>{"Version":"1"}</code> </p> </li> </ul> <p>The resource query results would <i>not</i> include the following items in the results, however. </p> <ul> <li> <p>An Amazon EC2 instance that has only the following tag: <code>{"Stage":"Deploy"}</code>.</p> <p>The instance does not have <b>all</b> of the tag keys specified in the filter, so it is excluded from the results.</p> </li> <li> <p>An RDS database that has the following two tags: <code>{"Stage":"Archived"}</code> and <code>{"Version":"4"}</code> </p> <p>The database has all of the tag keys, but none of those keys has an associated value that matches at least one of the specified values in the filter.</p> </li> </ul> <p>Example: <code>"TagFilters": [ { "Key": "Stage", "Values": [ "Gamma", "Beta" ] }</code> </p> </li> <li> <p> <code>StackIdentifier</code> – applicable only if <code>Type</code> = <code>CLOUDFORMATION_STACK_1_0</code>. The value of this parameter is the Amazon Resource Name (ARN) of the CloudFormation stack whose resources you want included in the group.</p> </li> </ul>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The query you can use to define a resource group or a search for resources. A <code>ResourceQuery</code> specifies both a query <code>Type</code> and a <code>Query</code> string as JSON string objects. See the examples section for example JSON strings. For more information about creating a resource group with a resource query, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/gettingstarted-query.html">Build queries and groups in Resource Groups</a> in the <i>Resource Groups User Guide</i> </p> <p>When you combine all of the elements together into a single string, any double quotes that are embedded inside another double quote pair must be escaped by preceding the embedded double quote with a backslash character (\\). For example, a complete <code>ResourceQuery</code> parameter must be formatted like the following CLI parameter example:</p> <p> <code>--resource-query \'{"Type":"TAG_FILTERS_1_0","Query":"{\\"ResourceTypeFilters\\":[\\"AWS::AllSupported\\"],\\"TagFilters\\":[{\\"Key\\":\\"Stage\\",\\"Values\\":[\\"Test\\"]}]}"}\'</code> </p> <p>In the preceding example, all of the double quote characters in the value part of the <code>Query</code> element must be escaped because the value itself is surrounded by double quotes. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-parameters-quoting-strings.html">Quoting strings</a> in the <i>Command Line Interface User Guide</i>.</p> <p>For the complete list of resource types that you can use in the array value for <code>ResourceTypeFilters</code>, see <a href="https://docs.aws.amazon.com/ARG/latest/userguide/supported-resources.html">Resources you can use with Resource Groups and Tag Editor</a> in the <i>Resource Groups User Guide</i>. For example:</p> <p> <code>"ResourceTypeFilters":["AWS::S3::Bucket", "AWS::EC2::Instance"]</code> </p>',
          ),
        ),
      }),
    )
    .output(UpdateGroupQueryOutputSchema),
}
