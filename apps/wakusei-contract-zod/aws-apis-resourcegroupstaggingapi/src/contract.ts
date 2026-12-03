import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DescribeReportCreationInputSchema,
  DescribeReportCreationOutputSchema,
  ExcludeCompliantResourcesSchema,
  GetComplianceSummaryOutputSchema,
  GetResourcesOutputSchema,
  GetTagKeysOutputSchema,
  GetTagValuesOutputSchema,
  GroupBySchema,
  IncludeComplianceDetailsSchema,
  RegionFilterListSchema,
  ResourceARNListForGetSchema,
  ResourceTypeFilterListSchema,
  StartReportCreationInputSchema,
  StartReportCreationOutputSchema,
  TagFilterListSchema,
  TagKeyFilterListSchema,
  TagKeySchema,
  TagResourcesInputSchema,
  TagResourcesOutputSchema,
  TagsPerPageSchema,
  TargetIdFilterListSchema,
  UntagResourcesInputSchema,
  UntagResourcesOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
      description:
        "<p>Describes the status of the <code>StartReportCreation</code> operation. </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
      successDescription: 'Success',
    })
    .input(DescribeReportCreationInputSchema)
    .output(DescribeReportCreationOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
      description:
        '<p>Returns a table that shows counts of resources that are noncompliant with their tag policies.</p> <p>For more information on tag policies, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">Tag Policies</a> in the <i>Organizations User Guide.</i> </p> <p>You can call this operation only from the organization\'s management account and from the us-east-1 Region.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        PaginationToken: z.string().exactOptional(),
        TargetIdFilters: z
          .intersection(
            TargetIdFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies target identifiers (usually, specific account IDs) to limit the output by. If you use this parameter, the count of returned noncompliant resources includes only resources with the specified target IDs.',
              }),
          )
          .exactOptional(),
        RegionFilters: z
          .intersection(
            RegionFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies a list of Amazon Web Services Regions to limit the output to. If you use this parameter, the count of returned noncompliant resources includes only resources in the specified Regions.',
              }),
          )
          .exactOptional(),
        ResourceTypeFilters: z
          .intersection(
            ResourceTypeFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies that you want the response to include information for only resources of the specified types. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances.</p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). Consult the <i> <a href="https://docs.aws.amazon.com/general/latest/gr/">Amazon Web Services General Reference</a> </i> for the following:</p> <ul> <li> <p>For a list of service name strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#genref-aws-service-namespaces">Amazon Web Services Service Namespaces</a>.</p> </li> <li> <p>For resource type strings, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arns-syntax">Example ARNs</a>.</p> </li> <li> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> </li> </ul> <p>You can specify multiple resource types by using a comma separated array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. </p>',
              }),
          )
          .exactOptional(),
        TagKeyFilters: z
          .intersection(
            TagKeyFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies that you want the response to include information for only resources that have tags with the specified tag keys. If you use this parameter, the count of returned noncompliant resources includes only resources that have the specified tag keys.',
              }),
          )
          .exactOptional(),
        GroupBy: z
          .intersection(
            GroupBySchema,
            z
              .any()
              .meta({
                description:
                  'Specifies a list of attributes to group the counts of noncompliant resources by. If supplied, the counts are sorted by those attributes.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetComplianceSummaryOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126GetResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
      description:
        '<p>Returns all the tagged or previously tagged resources that are located in the specified Amazon Web Services Region for the account.</p> <p>Depending on what information you want returned, you can also specify the following:</p> <ul> <li> <p> <i>Filters</i> that specify what tags and resource types you want returned. The response includes all tags that are associated with the requested resources.</p> </li> <li> <p>Information about compliance with the account\'s effective tag policy. For more information on tag policies, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">Tag Policies</a> in the <i>Organizations User Guide.</i> </p> </li> </ul> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourcesPerPage: z.string().exactOptional(),
        PaginationToken: z.string().exactOptional(),
        TagFilters: z
          .intersection(
            TagFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specifies a list of TagFilters (keys and values) to restrict the output to only those resources that have tags with the specified keys and, if included, the specified values. Each <code>TagFilter</code> must contain a key with values optional. A request can include up to 50 keys, and each key can include up to 20 values. </p> <p>Note the following when deciding how to use TagFilters:</p> <ul> <li> <p>If you <i>don't</i> specify a <code>TagFilter</code>, the response includes all resources that are currently tagged or ever had a tag. Resources that currently don't have tags are shown with an empty tag set, like this: <code>\"Tags\": []</code>.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns only those resources that satisfy all filters.</p> </li> <li> <p>If you specify a filter that contains more than one value for a key, the response returns resources that match <i>any</i> of the specified values for that key.</p> </li> <li> <p>If you don't specify a value for a key, the response returns all resources that are tagged with that key, with any or no value.</p> <p>For example, for the following filters: <code>filter1= {keyA,{value1}}</code>, <code>filter2={keyB,{value2,value3,value4}}</code>, <code>filter3= {keyC}</code>:</p> <ul> <li> <p> <code>GetResources({filter1})</code> returns resources tagged with <code>key1=value1</code> </p> </li> <li> <p> <code>GetResources({filter2})</code> returns resources tagged with <code>key2=value2</code> or <code>key2=value3</code> or <code>key2=value4</code> </p> </li> <li> <p> <code>GetResources({filter3})</code> returns resources tagged with any tag with the key <code>key3</code>, and with any or no value</p> </li> <li> <p> <code>GetResources({filter1,filter2,filter3})</code> returns resources tagged with <code>(key1=value1) and (key2=value2 or key2=value3 or key2=value4) and (key3, any or no value)</code> </p> </li> </ul> </li> </ul>",
              }),
          )
          .exactOptional(),
        TagsPerPage: z
          .intersection(
            TagsPerPageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Amazon Web Services recommends using <code>ResourcesPerPage</code> instead of this parameter.</p> <p>A limit that restricts the number of tags (key and value pairs) returned by <code>GetResources</code> in paginated output. A resource with no tags is counted as having one tag (one key and value pair).</p> <p> <code>GetResources</code> does not split a resource and its associated tags across pages. If the specified <code>TagsPerPage</code> would cause such a break, a <code>PaginationToken</code> is returned in place of the affected resource and its tags. Use that token in another request to get the remaining data. For example, if you specify a <code>TagsPerPage</code> of <code>100</code> and the account has 22 resources with 10 tags each (meaning that each resource has 10 key and value pairs), the output will consist of three pages. The first page displays the first 10 resources, each with its 10 tags. The second page displays the next 10 resources, each with its 10 tags. The third page displays the remaining 2 resources, each with its 10 tags.</p> <p>You can set <code>TagsPerPage</code> to a minimum of 100 items up to a maximum of 500 items.</p>',
              }),
          )
          .exactOptional(),
        ResourceTypeFilters: z
          .intersection(
            ResourceTypeFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies the resource types that you want included in the response. The format of each resource type is <code>service[:resourceType]</code>. For example, specifying a resource type of <code>ec2</code> returns all Amazon EC2 resources (which includes EC2 instances). Specifying a resource type of <code>ec2:instance</code> returns only EC2 instances. </p> <p>The string for each service name and resource type is the same as that embedded in a resource\'s Amazon Resource Name (ARN). For the list of services whose resources you can use in this parameter, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>.</p> <p>You can specify multiple resource types by using an array. The array can include up to 100 items. Note that the length constraint requirement applies to each resource type filter. For example, the following string would limit the response to only Amazon EC2 instances, Amazon S3 buckets, or any Audit Manager resource:</p> <p> <code>ec2:instance,s3:bucket,auditmanager</code> </p>',
              }),
          )
          .exactOptional(),
        IncludeComplianceDetails: z
          .intersection(
            IncludeComplianceDetailsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to include details regarding the compliance with the effective tag policy. Set this to <code>true</code> to determine whether resources are compliant with the tag policy and to get details.',
              }),
          )
          .exactOptional(),
        ExcludeCompliantResources: z
          .intersection(
            ExcludeCompliantResourcesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies whether to exclude resources that are compliant with the tag policy. Set this to <code>true</code> if you are interested in retrieving information on noncompliant resources only.</p> <p>You can use this parameter only if the <code>IncludeComplianceDetails</code> parameter is also set to <code>true</code>.</p>',
              }),
          )
          .exactOptional(),
        ResourceARNList: z
          .intersection(
            ResourceARNListForGetSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specifies a list of ARNs of resources for which you want to retrieve tag data. You can't specify both this parameter and any of the pagination parameters (<code>ResourcesPerPage</code>, <code>TagsPerPage</code>, <code>PaginationToken</code>) in the same request. If you specify both, you get an <code>Invalid Parameter</code> exception.</p> <p>If a resource specified by this parameter doesn't exist, it doesn't generate an error; it simply isn't included in the response.</p> <p>An ARN (Amazon Resource Name) uniquely identifies a resource. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html\">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a> in the <i>Amazon Web Services General Reference</i>.</p>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetResourcesOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
      description:
        '<p>Returns all tag keys currently in use in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ PaginationToken: z.string().exactOptional() }))
    .output(GetTagKeysOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
      description:
        '<p>Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PaginationToken: z.string().exactOptional(),
        Key: z.intersection(
          TagKeySchema,
          z
            .any()
            .meta({
              description:
                'Specifies the tag key for which you want to list all existing values that are currently used in the specified Amazon Web Services Region for the calling account.',
            }),
        ),
      }),
    )
    .output(GetTagValuesOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
      description:
        "<p>Generates a report that lists all tagged resources in the accounts across your organization and tells whether each resource is compliant with the effective tag policy. Compliance data is refreshed daily. The report is generated asynchronously.</p> <p>The generated report is saved to the following location:</p> <p> <code>s3://example-bucket/AwsTagPolicies/o-exampleorgid/YYYY-MM-ddTHH:mm:ssZ/report.csv</code> </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
      successDescription: 'Success',
    })
    .input(StartReportCreationInputSchema)
    .output(StartReportCreationOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126TagResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
      description:
        '<p>Applies one or more tags to the specified resources. Note the following:</p> <ul> <li> <p>Not all resources can have tags. For a list of services with resources that support tagging using this operation, see <a href="https://docs.aws.amazon.com/resourcegroupstagging/latest/APIReference/supported-services.html">Services that support the Resource Groups Tagging API</a>. If the resource doesn\'t yet support this operation, the resource\'s service might support tagging using its own API operations. For more information, refer to the documentation for that service.</p> </li> <li> <p>Each resource can have up to 50 tags. For other limits, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html#tag-conventions">Tag Naming and Usage Conventions</a> in the <i>Amazon Web Services General Reference.</i> </p> </li> <li> <p>You can only tag resources that are located in the specified Amazon Web Services Region for the Amazon Web Services account.</p> </li> <li> <p>To add tags to a resource, you need the necessary permissions for the service that the resource belongs to as well as permissions for adding tags. For more information, see the documentation for each service.</p> </li> </ul> <important> <p>Do not store personally identifiable information (PII) or other confidential or sensitive information in tags. We use tags to provide you with billing and administration services. Tags are not intended to be used for private or sensitive data.</p> </important> <p> <b>Minimum permissions</b> </p> <p>In addition to the <code>tag:TagResources</code> permission required by this operation, you must also have the tagging permission defined by the service that created the resource. For example, to tag an Amazon EC2 instance using the <code>TagResources</code> operation, you must have both of the following permissions:</p> <ul> <li> <p> <code>tag:TagResource</code> </p> </li> <li> <p> <code>ec2:CreateTags</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(TagResourcesInputSchema)
    .output(TagResourcesOutputSchema),
  postXAmzTargetResourceGroupsTaggingAPI20170126UntagResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
      description:
        '<p>Removes the specified tags from the specified resources. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from a resource that were already removed. Note the following:</p> <ul> <li> <p>To remove tags from a resource, you need the necessary permissions for the service that the resource belongs to as well as permissions for removing tags. For more information, see the documentation for the service whose resource you want to untag.</p> </li> <li> <p>You can only tag resources that are located in the specified Amazon Web Services Region for the calling Amazon Web Services account.</p> </li> </ul> <p> <b>Minimum permissions</b> </p> <p>In addition to the <code>tag:UntagResources</code> permission required by this operation, you must also have the remove tags permission defined by the service that created the resource. For example, to remove the tags from an Amazon EC2 instance using the <code>UntagResources</code> operation, you must have both of the following permissions:</p> <ul> <li> <p> <code>tag:UntagResource</code> </p> </li> <li> <p> <code>ec2:DeleteTags</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(UntagResourcesInputSchema)
    .output(UntagResourcesOutputSchema),
}
