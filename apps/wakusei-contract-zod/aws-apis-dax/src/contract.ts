import { oc } from '@orpc/contract'
import {
  CreateClusterRequestSchema,
  CreateClusterResponseSchema,
  CreateParameterGroupRequestSchema,
  CreateParameterGroupResponseSchema,
  CreateSubnetGroupRequestSchema,
  CreateSubnetGroupResponseSchema,
  DecreaseReplicationFactorRequestSchema,
  DecreaseReplicationFactorResponseSchema,
  DeleteClusterRequestSchema,
  DeleteClusterResponseSchema,
  DeleteParameterGroupRequestSchema,
  DeleteParameterGroupResponseSchema,
  DeleteSubnetGroupRequestSchema,
  DeleteSubnetGroupResponseSchema,
  DescribeClustersRequestSchema,
  DescribeClustersResponseSchema,
  DescribeDefaultParametersRequestSchema,
  DescribeDefaultParametersResponseSchema,
  DescribeEventsRequestSchema,
  DescribeEventsResponseSchema,
  DescribeParameterGroupsRequestSchema,
  DescribeParameterGroupsResponseSchema,
  DescribeParametersRequestSchema,
  DescribeParametersResponseSchema,
  DescribeSubnetGroupsRequestSchema,
  DescribeSubnetGroupsResponseSchema,
  IncreaseReplicationFactorRequestSchema,
  IncreaseReplicationFactorResponseSchema,
  ListTagsRequestSchema,
  ListTagsResponseSchema,
  RebootNodeRequestSchema,
  RebootNodeResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateClusterRequestSchema,
  UpdateClusterResponseSchema,
  UpdateParameterGroupRequestSchema,
  UpdateParameterGroupResponseSchema,
  UpdateSubnetGroupRequestSchema,
  UpdateSubnetGroupResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonDAXV3CreateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
      description:
        'Creates a DAX cluster. All nodes in the cluster run the same DAX caching software.',
      successDescription: 'Success',
    })
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema),
  postXAmzTargetAmazonDAXV3CreateParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
      description:
        'Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.',
      successDescription: 'Success',
    })
    .input(CreateParameterGroupRequestSchema)
    .output(CreateParameterGroupResponseSchema),
  postXAmzTargetAmazonDAXV3CreateSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
      description: 'Creates a new subnet group.',
      successDescription: 'Success',
    })
    .input(CreateSubnetGroupRequestSchema)
    .output(CreateSubnetGroupResponseSchema),
  postXAmzTargetAmazonDAXV3DecreaseReplicationFactor: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
      description:
        '<p>Removes one or more nodes from a DAX cluster.</p> <note> <p>You cannot use <code>DecreaseReplicationFactor</code> to remove the last node in a DAX cluster. If you need to do this, use <code>DeleteCluster</code> instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(DecreaseReplicationFactorRequestSchema)
    .output(DecreaseReplicationFactorResponseSchema),
  postXAmzTargetAmazonDAXV3DeleteCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DeleteCluster',
      description:
        'Deletes a previously provisioned DAX cluster. <i>DeleteCluster</i> deletes all associated nodes, node endpoints and the DAX cluster itself. When you receive a successful response from this action, DAX immediately begins deleting the cluster; you cannot cancel or revert this action.',
      successDescription: 'Success',
    })
    .input(DeleteClusterRequestSchema)
    .output(DeleteClusterResponseSchema),
  postXAmzTargetAmazonDAXV3DeleteParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
      description:
        'Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters.',
      successDescription: 'Success',
    })
    .input(DeleteParameterGroupRequestSchema)
    .output(DeleteParameterGroupResponseSchema),
  postXAmzTargetAmazonDAXV3DeleteSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DeleteSubnetGroup',
      description:
        '<p>Deletes a subnet group.</p> <note> <p>You cannot delete a subnet group if it is associated with any DAX clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteSubnetGroupRequestSchema)
    .output(DeleteSubnetGroupResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeClusters',
      description:
        '<p>Returns information about all provisioned DAX clusters if no cluster identifier is specified, or about a specific DAX cluster if a cluster identifier is supplied.</p> <p>If the cluster is in the CREATING state, only cluster level information will be displayed until all of the nodes are successfully provisioned.</p> <p>If the cluster is in the DELETING state, only cluster level information will be displayed.</p> <p>If nodes are currently being added to the DAX cluster, node endpoint information and creation time for the additional nodes will not be displayed until they are completely provisioned. When the DAX cluster state is <i>available</i>, the cluster is ready for use.</p> <p>If nodes are currently being removed from the DAX cluster, no endpoint information for the removed nodes is displayed.</p>',
      successDescription: 'Success',
    })
    .input(DescribeClustersRequestSchema)
    .output(DescribeClustersResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeDefaultParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeDefaultParameters',
      description: 'Returns the default system parameter information for the DAX caching software.',
      successDescription: 'Success',
    })
    .input(DescribeDefaultParametersRequestSchema)
    .output(DescribeDefaultParametersResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeEvents',
      description:
        "<p>Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last 24 hours are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      successDescription: 'Success',
    })
    .input(DescribeEventsRequestSchema)
    .output(DescribeEventsResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeParameterGroups',
      description:
        'Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group.',
      successDescription: 'Success',
    })
    .input(DescribeParameterGroupsRequestSchema)
    .output(DescribeParameterGroupsResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeParameters',
      description: 'Returns the detailed parameter list for a particular parameter group.',
      successDescription: 'Success',
    })
    .input(DescribeParametersRequestSchema)
    .output(DescribeParametersResponseSchema),
  postXAmzTargetAmazonDAXV3DescribeSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.DescribeSubnetGroups',
      description:
        'Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group.',
      successDescription: 'Success',
    })
    .input(DescribeSubnetGroupsRequestSchema)
    .output(DescribeSubnetGroupsResponseSchema),
  postXAmzTargetAmazonDAXV3IncreaseReplicationFactor: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
      description: 'Adds one or more nodes to a DAX cluster.',
      successDescription: 'Success',
    })
    .input(IncreaseReplicationFactorRequestSchema)
    .output(IncreaseReplicationFactorResponseSchema),
  postXAmzTargetAmazonDAXV3ListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.ListTags',
      description:
        'List all of the tags for a DAX cluster. You can call <code>ListTags</code> up to 10 times per second, per account.',
      successDescription: 'Success',
    })
    .input(ListTagsRequestSchema)
    .output(ListTagsResponseSchema),
  postXAmzTargetAmazonDAXV3RebootNode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.RebootNode',
      description:
        '<p>Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING.</p> <note> <p> <code>RebootNode</code> restarts the DAX engine process and does not remove the contents of the cache. </p> </note>',
      successDescription: 'Success',
    })
    .input(RebootNodeRequestSchema)
    .output(RebootNodeResponseSchema),
  postXAmzTargetAmazonDAXV3TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.TagResource',
      description:
        'Associates a set of tags with a DAX resource. You can call <code>TagResource</code> up to 5 times per second, per account. ',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAmazonDAXV3UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.UntagResource',
      description:
        'Removes the association of tags from a DAX resource. You can call <code>UntagResource</code> up to 5 times per second, per account. ',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAmazonDAXV3UpdateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
      description:
        'Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      successDescription: 'Success',
    })
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResponseSchema),
  postXAmzTargetAmazonDAXV3UpdateParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
      description:
        'Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      successDescription: 'Success',
    })
    .input(UpdateParameterGroupRequestSchema)
    .output(UpdateParameterGroupResponseSchema),
  postXAmzTargetAmazonDAXV3UpdateSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
      description: 'Modifies an existing subnet group.',
      successDescription: 'Success',
    })
    .input(UpdateSubnetGroupRequestSchema)
    .output(UpdateSubnetGroupResponseSchema),
}
