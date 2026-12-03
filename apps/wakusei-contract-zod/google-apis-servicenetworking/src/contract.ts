import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ListConnectionsResponseSchema, OperationSchema } from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  patchV1betaNameConnections: oc
    .route({
      method: 'PATCH',
      path: '/v1beta/{name}/connections',
      tags: ['services'],
      description:
        'Updates the allocated ranges that are assigned to a connection. The response from the `get` operation will be of type `Connection` if the operation successfully completes.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
        updateMask: z.string().exactOptional(),
        network: z
          .string()
          .meta({
            description:
              "The name of service consumer's VPC network that's connected with service producer network, in the following format: `projects/{project}/global/networks/{network}`. `{project}` is a project number, such as in `12345` that includes the VPC service consumer's VPC network. `{network}` is the name of the service consumer's VPC network.",
          })
          .exactOptional(),
        peering: z
          .string()
          .meta({
            description:
              'Output only. The name of the VPC Network Peering connection that was created by the service producer.',
          })
          .exactOptional(),
        reservedPeeringRanges: z
          .array(z.string())
          .meta({
            description:
              'The name of one or more allocated IP address ranges for this service producer of type `PEERING`. Note that invoking this method with a different range when connection is already established will not modify already provisioned service producer subnetworks.',
          })
          .exactOptional(),
        service: z
          .string()
          .meta({
            description:
              "Output only. The name of the peering service that's associated with this connection, in the following format: `services/{service name}`.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1betaParentConnections: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/connections',
      tags: ['services'],
      description:
        "List the private connections that are configured in a service consumer's VPC network.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        network: z.string().exactOptional(),
      }),
    )
    .output(ListConnectionsResponseSchema),
  postV1betaParentConnections: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/connections',
      tags: ['services'],
      description:
        "Creates a private connection that establishes a VPC Network Peering connection to a VPC network in the service producer's organization. The administrator of the service consumer's VPC network invokes this method. The administrator must assign one or more allocated IP ranges for provisioning subnetworks in the service producer's VPC network. This connection is used for all supported services in the service producer's organization, so it only needs to be invoked once. The response from the `get` operation will be of type `Connection` if the operation successfully completes.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        network: z
          .string()
          .meta({
            description:
              "The name of service consumer's VPC network that's connected with service producer network, in the following format: `projects/{project}/global/networks/{network}`. `{project}` is a project number, such as in `12345` that includes the VPC service consumer's VPC network. `{network}` is the name of the service consumer's VPC network.",
          })
          .exactOptional(),
        peering: z
          .string()
          .meta({
            description:
              'Output only. The name of the VPC Network Peering connection that was created by the service producer.',
          })
          .exactOptional(),
        reservedPeeringRanges: z
          .array(z.string())
          .meta({
            description:
              'The name of one or more allocated IP address ranges for this service producer of type `PEERING`. Note that invoking this method with a different range when connection is already established will not modify already provisioned service producer subnetworks.',
          })
          .exactOptional(),
        service: z
          .string()
          .meta({
            description:
              "Output only. The name of the peering service that's associated with this connection, in the following format: `services/{service name}`.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaParentAddSubnetwork: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}:addSubnetwork',
      tags: ['services'],
      description:
        "For service producers, provisions a new subnet in a peered service's shared VPC network in the requested region and with the requested size that's expressed as a CIDR range (number of leading bits of ipV4 network mask). The method checks against the assigned allocated ranges to find a non-conflicting IP address range. The method will reuse a subnet if subsequent calls contain the same subnet name, region, and prefix length. This method will make producer's tenant project to be a shared VPC service project as needed. The response from the `get` operation will be of type `Subnetwork` if the operation successfully completes.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        consumer: z
          .string()
          .meta({
            description:
              'Required. A resource that represents the service consumer, such as `projects/123456`. The project number can be different from the value in the consumer network parameter. For example, the network might be part of a Shared VPC network. In those cases, Service Networking validates that this resource belongs to that Shared VPC.',
          })
          .exactOptional(),
        consumerNetwork: z
          .string()
          .meta({
            description:
              "Required. The name of the service consumer's VPC network. The network must have an existing private connection that was provisioned through the connections.create method. The name must be in the following format: `projects/{project}/global/networks/{network}`, where {project} is a project number, such as `12345`. {network} is the name of a VPC network in the project.",
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'An optional description of the subnet.' })
          .exactOptional(),
        ipPrefixLength: z
          .int32()
          .meta({
            description:
              "Required. The prefix length of the subnet's IP address range. Use CIDR range notation, such as `30` to provision a subnet with an `x.x.x.x/30` CIDR range. The IP address range is drawn from a pool of available ranges in the service consumer's allocated range.",
          })
          .exactOptional(),
        region: z
          .string()
          .meta({
            description:
              'Required. The name of a [region](/compute/docs/regions-zones) for the subnet, such `europe-west1`.',
          })
          .exactOptional(),
        requestedAddress: z
          .string()
          .meta({
            description:
              "Optional. The starting address of a range. The address must be a valid IPv4 address in the x.x.x.x format. This value combined with the IP prefix range is the CIDR range for the subnet. The range must be within the allocated range that is assigned to the private connection. If the CIDR range isn't available, the call fails.",
          })
          .exactOptional(),
        subnetwork: z
          .string()
          .meta({
            description:
              'Required. A name for the new subnet. For information about the naming requirements, see [subnetwork](/compute/docs/reference/rest/v1/subnetworks) in the Compute API documentation.',
          })
          .exactOptional(),
        subnetworkUsers: z
          .array(z.string())
          .meta({
            description:
              'A list of members that are granted the `compute.networkUser` role on the subnet.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  postV1betaParentSearchRange: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}:searchRange',
      tags: ['services'],
      description:
        'Service producers can use this method to find a currently unused range within consumer allocated ranges. This returned range is not reserved, and not guaranteed to remain unused. It will validate previously provided allocated ranges, find non-conflicting sub-range of requested size (expressed in number of leading bits of ipv4 network mask, as in CIDR range notation). Operation',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        ipPrefixLength: z
          .int32()
          .meta({
            description:
              "Required. The prefix length of the IP range. Use usual CIDR range notation. For example, '30' to find unused x.x.x.x/30 CIDR range. Actual range will be determined using allocated range for the consumer peered network and returned in the result.",
          })
          .exactOptional(),
        network: z
          .string()
          .meta({
            description:
              "Network name in the consumer project. This network must have been already peered with a shared VPC network using CreateConnection method. Must be in a form 'projects/{project}/global/networks/{network}'. {project} is a project number, as in '12345' {network} is network name.",
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
