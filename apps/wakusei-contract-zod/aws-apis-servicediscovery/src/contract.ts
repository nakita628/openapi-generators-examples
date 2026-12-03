import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateHttpNamespaceRequestSchema,
  CreateHttpNamespaceResponseSchema,
  CreatePrivateDnsNamespaceRequestSchema,
  CreatePrivateDnsNamespaceResponseSchema,
  CreatePublicDnsNamespaceRequestSchema,
  CreatePublicDnsNamespaceResponseSchema,
  CreateServiceRequestSchema,
  CreateServiceResponseSchema,
  DeleteNamespaceRequestSchema,
  DeleteNamespaceResponseSchema,
  DeleteServiceRequestSchema,
  DeleteServiceResponseSchema,
  DeregisterInstanceRequestSchema,
  DeregisterInstanceResponseSchema,
  DiscoverInstancesRequestSchema,
  DiscoverInstancesResponseSchema,
  GetInstanceRequestSchema,
  GetInstanceResponseSchema,
  GetInstancesHealthStatusResponseSchema,
  GetNamespaceRequestSchema,
  GetNamespaceResponseSchema,
  GetOperationRequestSchema,
  GetOperationResponseSchema,
  GetServiceRequestSchema,
  GetServiceResponseSchema,
  InstanceIdListSchema,
  ListInstancesResponseSchema,
  ListNamespacesResponseSchema,
  ListOperationsResponseSchema,
  ListServicesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  NamespaceFiltersSchema,
  OperationFiltersSchema,
  RegisterInstanceRequestSchema,
  RegisterInstanceResponseSchema,
  ResourceIdSchema,
  ServiceFiltersSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateHttpNamespaceRequestSchema,
  UpdateHttpNamespaceResponseSchema,
  UpdateInstanceCustomHealthStatusRequestSchema,
  UpdatePrivateDnsNamespaceRequestSchema,
  UpdatePrivateDnsNamespaceResponseSchema,
  UpdatePublicDnsNamespaceRequestSchema,
  UpdatePublicDnsNamespaceResponseSchema,
  UpdateServiceRequestSchema,
  UpdateServiceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetRoute53AutoNamingV20170314CreateHttpNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateHttpNamespace',
      description:
        '<p>Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a <code>DiscoverInstances</code> request but can\'t be discovered using DNS.</p> <p>For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateHttpNamespaceRequestSchema)
    .output(CreateHttpNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314CreatePrivateDnsNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePrivateDnsNamespace',
      description:
        'Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. Service instances that are registered using a private DNS namespace can be discovered using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreatePrivateDnsNamespaceRequestSchema)
    .output(CreatePrivateDnsNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314CreatePublicDnsNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.CreatePublicDnsNamespace',
      description:
        '<p>Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace <code>example.com</code> and name your service <code>backend</code>, the resulting DNS name for the service is <code>backend.example.com</code>. You can discover instances that were registered with a public DNS namespace by using either a <code>DiscoverInstances</code> request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p> <important> <p>The <code>CreatePublicDnsNamespace</code> API operation is not supported in the Amazon Web Services GovCloud (US) Regions.</p> </important>',
      successDescription: 'Success',
    })
    .input(CreatePublicDnsNamespaceRequestSchema)
    .output(CreatePublicDnsNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314CreateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.CreateService',
      description:
        '<p>Creates a service. This action defines the configuration for the following entities:</p> <ul> <li> <p>For public and private DNS namespaces, one of the following combinations of DNS records in Amazon Route 53:</p> <ul> <li> <p> <code>A</code> </p> </li> <li> <p> <code>AAAA</code> </p> </li> <li> <p> <code>A</code> and <code>AAAA</code> </p> </li> <li> <p> <code>SRV</code> </p> </li> <li> <p> <code>CNAME</code> </p> </li> </ul> </li> <li> <p>Optionally, a health check</p> </li> </ul> <p>After you create the service, you can submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_RegisterInstance.html">RegisterInstance</a> request, and Cloud Map uses the values in the configuration to create the specified entities.</p> <p>For the current quota on the number of instances that you can register using the same namespace and using the same service, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314DeleteNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteNamespace',
      description:
        'Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails.',
      successDescription: 'Success',
    })
    .input(DeleteNamespaceRequestSchema)
    .output(DeleteNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314DeleteService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
      description:
        'Deletes a specified service. If the service still contains one or more registered instances, the request fails.',
      successDescription: 'Success',
    })
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314DeregisterInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
      description:
        'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
      successDescription: 'Success',
    })
    .input(DeregisterInstanceRequestSchema)
    .output(DeregisterInstanceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314DiscoverInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
      description:
        'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
      successDescription: 'Success',
    })
    .input(DiscoverInstancesRequestSchema)
    .output(DiscoverInstancesResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314GetInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
      description: 'Gets information about a specified instance.',
      successDescription: 'Success',
    })
    .input(GetInstanceRequestSchema)
    .output(GetInstanceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314GetInstancesHealthStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
      description:
        "<p>Gets the current health status (<code>Healthy</code>, <code>Unhealthy</code>, or <code>Unknown</code>) of one or more instances that are associated with a specified service.</p> <note> <p>There's a brief delay between when you register an instance and when the health status for the instance is available. </p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({ description: 'The ID of the service that the instance is associated with.' }),
        ),
        Instances: z
          .intersection(
            InstanceIdListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An array that contains the IDs of all the instances that you want to get the health status for.</p> <p>If you omit <code>Instances</code>, Cloud Map returns the health status for all the instances that are associated with the specified service.</p> <note> <p>To get the IDs for the instances that you\'ve registered by using a specified service, submit a <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListInstances.html">ListInstances</a> request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetInstancesHealthStatusResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314GetNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetNamespace',
      description: 'Gets information about a namespace.',
      successDescription: 'Success',
    })
    .input(GetNamespaceRequestSchema)
    .output(GetNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314GetOperation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetOperation',
      description:
        '<p>Gets information about any operation that returns an operation ID in the response, such as a <code>CreateService</code> request.</p> <note> <p>To get a list of operations that match specified criteria, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_ListOperations.html">ListOperations</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetOperationRequestSchema)
    .output(GetOperationResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314GetService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
      description: 'Gets the settings for a specified service.',
      successDescription: 'Success',
    })
    .input(GetServiceRequestSchema)
    .output(GetServiceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314ListInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
      description:
        'Lists summary information about the instances that you registered by using a specified service.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({ description: 'The ID of the service that you want to list instances for.' }),
        ),
      }),
    )
    .output(ListInstancesResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314ListNamespaces: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
      description:
        'Lists summary information about the namespaces that were created by the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            NamespaceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314ListOperations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
      description: 'Lists operations that match the criteria that you specify.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OperationFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314ListServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListServices',
      description:
        'Lists summary information for all the services that are associated with one or more specified namespaces.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ServiceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServicesResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
      description: 'Lists tags for the specified resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314RegisterInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.RegisterInstance',
      description:
        '<p>Creates or updates one or more records and, optionally, creates a health check based on the settings in a specified service. When you submit a <code>RegisterInstance</code> request, the following occurs:</p> <ul> <li> <p>For each DNS record that you define in the service that\'s specified by <code>ServiceId</code>, a record is created or updated in the hosted zone that\'s associated with the corresponding namespace.</p> </li> <li> <p>If the service includes <code>HealthCheckConfig</code>, a health check is created based on the settings in the health check configuration.</p> </li> <li> <p>The health check, if any, is associated with each of the new or updated records.</p> </li> </ul> <important> <p>One <code>RegisterInstance</code> request must complete before you can submit another request and specify the same service ID and instance ID.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_CreateService.html">CreateService</a>.</p> <p>When Cloud Map receives a DNS query for the specified DNS name, it returns the applicable value:</p> <ul> <li> <p> <b>If the health check is healthy</b>: returns all the records</p> </li> <li> <p> <b>If the health check is unhealthy</b>: returns the applicable value for the last healthy instance</p> </li> <li> <p> <b>If you didn\'t specify a health check configuration</b>: returns all the records</p> </li> </ul> <p>For the current quota on the number of instances that you can register using the same namespace and using the same service, see <a href="https://docs.aws.amazon.com/cloud-map/latest/dg/cloud-map-limits.html">Cloud Map quotas</a> in the <i>Cloud Map Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterInstanceRequestSchema)
    .output(RegisterInstanceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.TagResource',
      description: 'Adds one or more tags to the specified resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UntagResource',
      description: 'Removes one or more tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314UpdateHttpNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateHttpNamespace',
      description: 'Updates an HTTP namespace.',
      successDescription: 'Success',
    })
    .input(UpdateHttpNamespaceRequestSchema)
    .output(UpdateHttpNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
      description:
        '<p>Submits a request to change the health status of a custom health check to healthy or unhealthy.</p> <p>You can use <code>UpdateInstanceCustomHealthStatus</code> to change the status only for custom health checks, which you define using <code>HealthCheckCustomConfig</code> when you create a service. You can\'t use it to change the status for Route 53 health checks, which you define using <code>HealthCheckConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_HealthCheckCustomConfig.html">HealthCheckCustomConfig</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateInstanceCustomHealthStatusRequestSchema),
  postXAmzTargetRoute53AutoNamingV20170314UpdatePrivateDnsNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace',
      description: 'Updates a private DNS namespace.',
      successDescription: 'Success',
    })
    .input(UpdatePrivateDnsNamespaceRequestSchema)
    .output(UpdatePrivateDnsNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdatePublicDnsNamespace',
      description: 'Updates a public DNS namespace.',
      successDescription: 'Success',
    })
    .input(UpdatePublicDnsNamespaceRequestSchema)
    .output(UpdatePublicDnsNamespaceResponseSchema),
  postXAmzTargetRoute53AutoNamingV20170314UpdateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateService',
      description:
        "<p>Submits a request to perform the following operations:</p> <ul> <li> <p>Update the TTL setting for existing <code>DnsRecords</code> configurations</p> </li> <li> <p>Add, update, or delete <code>HealthCheckConfig</code> for a specified service</p> <note> <p>You can't add, update, or delete a <code>HealthCheckCustomConfig</code> configuration.</p> </note> </li> </ul> <p>For public and private DNS namespaces, note the following:</p> <ul> <li> <p>If you omit any existing <code>DnsRecords</code> or <code>HealthCheckConfig</code> configurations from an <code>UpdateService</code> request, the configurations are deleted from the service.</p> </li> <li> <p>If you omit an existing <code>HealthCheckCustomConfig</code> configuration from an <code>UpdateService</code> request, the configuration isn't deleted from the service.</p> </li> </ul> <p>When you update settings for a service, Cloud Map also updates the corresponding settings in all the records and health checks that were created by using the specified service.</p>",
      successDescription: 'Success',
    })
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema),
}
