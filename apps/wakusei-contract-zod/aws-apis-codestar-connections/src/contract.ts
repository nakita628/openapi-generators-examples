import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateConnectionInputSchema,
  CreateConnectionOutputSchema,
  CreateHostInputSchema,
  CreateHostOutputSchema,
  DeleteConnectionInputSchema,
  DeleteConnectionOutputSchema,
  DeleteHostInputSchema,
  DeleteHostOutputSchema,
  GetConnectionInputSchema,
  GetConnectionOutputSchema,
  GetHostInputSchema,
  GetHostOutputSchema,
  HostArnSchema,
  ListConnectionsOutputSchema,
  ListHostsOutputSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  ProviderTypeSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateHostInputSchema,
  UpdateHostOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
      description:
        'Creates a connection that can then be given to other AWS services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console.',
      successDescription: 'Success',
    })
    .input(CreateConnectionInputSchema)
    .output(CreateConnectionOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
      description:
        '<p>Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateHostInputSchema)
    .output(CreateHostOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
      description: 'The connection to be deleted.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionInputSchema)
    .output(DeleteConnectionOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
      description:
        '<p>The host to be deleted. Before you delete a host, all connections associated to the host must be deleted.</p> <note> <p>A host cannot be deleted if it is in the VPC_CONFIG_INITIALIZING or VPC_CONFIG_DELETING state.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteHostInputSchema)
    .output(DeleteHostOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
      description:
        'Returns the connection ARN and details such as status, owner, and provider type.',
      successDescription: 'Success',
    })
    .input(GetConnectionInputSchema)
    .output(GetConnectionOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
      description:
        'Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration.',
      successDescription: 'Success',
    })
    .input(GetHostInputSchema)
    .output(GetHostOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
      description: 'Lists the connections associated with your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProviderTypeFilter: z
          .intersection(
            ProviderTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
              }),
          )
          .exactOptional(),
        HostArnFilter: z
          .intersection(
            HostArnSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of connections to those associated with a specified host.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConnectionsOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
      description: 'Lists the hosts associated with your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListHostsOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
      description:
        'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
      description: 'Removes tags from an AWS resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
      description: 'Updates a specified host with the provided configurations.',
      successDescription: 'Success',
    })
    .input(UpdateHostInputSchema)
    .output(UpdateHostOutputSchema),
}
