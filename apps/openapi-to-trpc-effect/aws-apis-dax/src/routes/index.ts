import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonDAXV3CreateClusterRouter } from './x-amz-target-amazon-daxv3-create-cluster'
import { XAmzTargetAmazonDAXV3CreateParameterGroupRouter } from './x-amz-target-amazon-daxv3-create-parameter-group'
import { XAmzTargetAmazonDAXV3CreateSubnetGroupRouter } from './x-amz-target-amazon-daxv3-create-subnet-group'
import { XAmzTargetAmazonDAXV3DecreaseReplicationFactorRouter } from './x-amz-target-amazon-daxv3-decrease-replication-factor'
import { XAmzTargetAmazonDAXV3DeleteClusterRouter } from './x-amz-target-amazon-daxv3-delete-cluster'
import { XAmzTargetAmazonDAXV3DeleteParameterGroupRouter } from './x-amz-target-amazon-daxv3-delete-parameter-group'
import { XAmzTargetAmazonDAXV3DeleteSubnetGroupRouter } from './x-amz-target-amazon-daxv3-delete-subnet-group'
import { XAmzTargetAmazonDAXV3DescribeClustersRouter } from './x-amz-target-amazon-daxv3-describe-clusters'
import { XAmzTargetAmazonDAXV3DescribeDefaultParametersRouter } from './x-amz-target-amazon-daxv3-describe-default-parameters'
import { XAmzTargetAmazonDAXV3DescribeEventsRouter } from './x-amz-target-amazon-daxv3-describe-events'
import { XAmzTargetAmazonDAXV3DescribeParameterGroupsRouter } from './x-amz-target-amazon-daxv3-describe-parameter-groups'
import { XAmzTargetAmazonDAXV3DescribeParametersRouter } from './x-amz-target-amazon-daxv3-describe-parameters'
import { XAmzTargetAmazonDAXV3DescribeSubnetGroupsRouter } from './x-amz-target-amazon-daxv3-describe-subnet-groups'
import { XAmzTargetAmazonDAXV3IncreaseReplicationFactorRouter } from './x-amz-target-amazon-daxv3-increase-replication-factor'
import { XAmzTargetAmazonDAXV3ListTagsRouter } from './x-amz-target-amazon-daxv3-list-tags'
import { XAmzTargetAmazonDAXV3RebootNodeRouter } from './x-amz-target-amazon-daxv3-reboot-node'
import { XAmzTargetAmazonDAXV3TagResourceRouter } from './x-amz-target-amazon-daxv3-tag-resource'
import { XAmzTargetAmazonDAXV3UntagResourceRouter } from './x-amz-target-amazon-daxv3-untag-resource'
import { XAmzTargetAmazonDAXV3UpdateClusterRouter } from './x-amz-target-amazon-daxv3-update-cluster'
import { XAmzTargetAmazonDAXV3UpdateParameterGroupRouter } from './x-amz-target-amazon-daxv3-update-parameter-group'
import { XAmzTargetAmazonDAXV3UpdateSubnetGroupRouter } from './x-amz-target-amazon-daxv3-update-subnet-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonDAXV3CreateCluster: XAmzTargetAmazonDAXV3CreateClusterRouter,
  XAmzTargetAmazonDAXV3CreateParameterGroup: XAmzTargetAmazonDAXV3CreateParameterGroupRouter,
  XAmzTargetAmazonDAXV3CreateSubnetGroup: XAmzTargetAmazonDAXV3CreateSubnetGroupRouter,
  XAmzTargetAmazonDAXV3DecreaseReplicationFactor:
    XAmzTargetAmazonDAXV3DecreaseReplicationFactorRouter,
  XAmzTargetAmazonDAXV3DeleteCluster: XAmzTargetAmazonDAXV3DeleteClusterRouter,
  XAmzTargetAmazonDAXV3DeleteParameterGroup: XAmzTargetAmazonDAXV3DeleteParameterGroupRouter,
  XAmzTargetAmazonDAXV3DeleteSubnetGroup: XAmzTargetAmazonDAXV3DeleteSubnetGroupRouter,
  XAmzTargetAmazonDAXV3DescribeClusters: XAmzTargetAmazonDAXV3DescribeClustersRouter,
  XAmzTargetAmazonDAXV3DescribeDefaultParameters:
    XAmzTargetAmazonDAXV3DescribeDefaultParametersRouter,
  XAmzTargetAmazonDAXV3DescribeEvents: XAmzTargetAmazonDAXV3DescribeEventsRouter,
  XAmzTargetAmazonDAXV3DescribeParameterGroups: XAmzTargetAmazonDAXV3DescribeParameterGroupsRouter,
  XAmzTargetAmazonDAXV3DescribeParameters: XAmzTargetAmazonDAXV3DescribeParametersRouter,
  XAmzTargetAmazonDAXV3DescribeSubnetGroups: XAmzTargetAmazonDAXV3DescribeSubnetGroupsRouter,
  XAmzTargetAmazonDAXV3IncreaseReplicationFactor:
    XAmzTargetAmazonDAXV3IncreaseReplicationFactorRouter,
  XAmzTargetAmazonDAXV3ListTags: XAmzTargetAmazonDAXV3ListTagsRouter,
  XAmzTargetAmazonDAXV3RebootNode: XAmzTargetAmazonDAXV3RebootNodeRouter,
  XAmzTargetAmazonDAXV3TagResource: XAmzTargetAmazonDAXV3TagResourceRouter,
  XAmzTargetAmazonDAXV3UntagResource: XAmzTargetAmazonDAXV3UntagResourceRouter,
  XAmzTargetAmazonDAXV3UpdateCluster: XAmzTargetAmazonDAXV3UpdateClusterRouter,
  XAmzTargetAmazonDAXV3UpdateParameterGroup: XAmzTargetAmazonDAXV3UpdateParameterGroupRouter,
  XAmzTargetAmazonDAXV3UpdateSubnetGroup: XAmzTargetAmazonDAXV3UpdateSubnetGroupRouter,
})
