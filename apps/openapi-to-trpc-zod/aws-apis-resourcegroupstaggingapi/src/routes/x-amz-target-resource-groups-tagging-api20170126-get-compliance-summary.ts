import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetComplianceSummaryOutputSchema,
  GroupBySchema,
  RegionFilterListSchema,
  ResourceTypeFilterListSchema,
  TagKeyFilterListSchema,
  TargetIdFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryRouter = t.router({
  postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary: t.procedure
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
    .output(GetComplianceSummaryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
