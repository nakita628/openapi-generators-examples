import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AppRunnerResourceArnSchema,
  AssociateCustomDomainRequestSchema,
  AssociateCustomDomainResponseSchema,
  AutoScalingConfigurationNameSchema,
  BooleanSchema,
  ConnectionNameSchema,
  CreateAutoScalingConfigurationRequestSchema,
  CreateAutoScalingConfigurationResponseSchema,
  CreateConnectionRequestSchema,
  CreateConnectionResponseSchema,
  CreateObservabilityConfigurationRequestSchema,
  CreateObservabilityConfigurationResponseSchema,
  CreateServiceRequestSchema,
  CreateServiceResponseSchema,
  CreateVpcConnectorRequestSchema,
  CreateVpcConnectorResponseSchema,
  CreateVpcIngressConnectionRequestSchema,
  CreateVpcIngressConnectionResponseSchema,
  DeleteAutoScalingConfigurationRequestSchema,
  DeleteAutoScalingConfigurationResponseSchema,
  DeleteConnectionRequestSchema,
  DeleteConnectionResponseSchema,
  DeleteObservabilityConfigurationRequestSchema,
  DeleteObservabilityConfigurationResponseSchema,
  DeleteServiceRequestSchema,
  DeleteServiceResponseSchema,
  DeleteVpcConnectorRequestSchema,
  DeleteVpcConnectorResponseSchema,
  DeleteVpcIngressConnectionRequestSchema,
  DeleteVpcIngressConnectionResponseSchema,
  DescribeAutoScalingConfigurationRequestSchema,
  DescribeAutoScalingConfigurationResponseSchema,
  DescribeCustomDomainsResponseSchema,
  DescribeObservabilityConfigurationRequestSchema,
  DescribeObservabilityConfigurationResponseSchema,
  DescribeServiceRequestSchema,
  DescribeServiceResponseSchema,
  DescribeVpcConnectorRequestSchema,
  DescribeVpcConnectorResponseSchema,
  DescribeVpcIngressConnectionRequestSchema,
  DescribeVpcIngressConnectionResponseSchema,
  DisassociateCustomDomainRequestSchema,
  DisassociateCustomDomainResponseSchema,
  ListAutoScalingConfigurationsResponseSchema,
  ListConnectionsResponseSchema,
  ListObservabilityConfigurationsResponseSchema,
  ListOperationsResponseSchema,
  ListServicesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListVpcConnectorsResponseSchema,
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsResponseSchema,
  ObservabilityConfigurationNameSchema,
  PauseServiceRequestSchema,
  PauseServiceResponseSchema,
  ResumeServiceRequestSchema,
  ResumeServiceResponseSchema,
  StartDeploymentRequestSchema,
  StartDeploymentResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateServiceRequestSchema,
  UpdateServiceResponseSchema,
  UpdateVpcIngressConnectionRequestSchema,
  UpdateVpcIngressConnectionResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAppRunnerAssociateCustomDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
      description:
        '<p>Associate your own domain name with the App Runner subdomain URL of your App Runner service.</p> <p>After you call <code>AssociateCustomDomain</code> and receive a successful response, use the information in the <a>CustomDomain</a> record that\'s returned to add CNAME records to your Domain Name System (DNS). For each mapped domain name, add a mapping to the target App Runner subdomain and one or more certificate validation records. App Runner then performs DNS validation to verify that you own or control the domain name that you associated. App Runner tracks domain validity in a certificate stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateCustomDomainRequestSchema)
    .output(AssociateCustomDomainResponseSchema),
  postXAmzTargetAppRunnerCreateAutoScalingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateAutoScalingConfiguration',
      description:
        '<p>Create an App Runner automatic scaling configuration resource. App Runner requires this resource when you create or update App Runner services and you require non-default auto scaling settings. You can share an auto scaling configuration across multiple services.</p> <p>Create multiple revisions of a configuration by calling this action multiple times using the same <code>AutoScalingConfigurationName</code>. The call returns incremental <code>AutoScalingConfigurationRevision</code> values. When you create a service and configure an auto scaling configuration resource, the service uses the latest active revision of the auto scaling configuration by default. You can optionally configure the service to use a specific revision.</p> <p>Configure a higher <code>MinSize</code> to increase the spread of your App Runner service over more Availability Zones in the Amazon Web Services Region. The tradeoff is a higher minimal cost.</p> <p>Configure a lower <code>MaxSize</code> to control your cost. The tradeoff is lower responsiveness during peak demand.</p>',
      successDescription: 'Success',
    })
    .input(CreateAutoScalingConfigurationRequestSchema)
    .output(CreateAutoScalingConfigurationResponseSchema),
  postXAmzTargetAppRunnerCreateConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateConnection',
      description:
        '<p>Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services.</p> <p>A connection resource is needed to access GitHub repositories. GitHub requires a user interface approval process through the App Runner console before you can use the connection.</p>',
      successDescription: 'Success',
    })
    .input(CreateConnectionRequestSchema)
    .output(CreateConnectionResponseSchema),
  postXAmzTargetAppRunnerCreateObservabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateObservabilityConfiguration',
      description:
        "<p>Create an App Runner observability configuration resource. App Runner requires this resource when you create or update App Runner services and you want to enable non-default observability features. You can share an observability configuration across multiple services.</p> <p>Create multiple revisions of a configuration by calling this action multiple times using the same <code>ObservabilityConfigurationName</code>. The call returns incremental <code>ObservabilityConfigurationRevision</code> values. When you create a service and configure an observability configuration resource, the service uses the latest active revision of the observability configuration by default. You can optionally configure the service to use a specific revision.</p> <p>The observability configuration resource is designed to configure multiple features (currently one feature, tracing). This action takes optional parameters that describe the configuration of these features (currently one parameter, <code>TraceConfiguration</code>). If you don't specify a feature parameter, App Runner doesn't enable the feature.</p>",
      successDescription: 'Success',
    })
    .input(CreateObservabilityConfigurationRequestSchema)
    .output(CreateObservabilityConfigurationResponseSchema),
  postXAmzTargetAppRunnerCreateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateService',
      description:
        '<p>Create an App Runner service. After the service is created, the action also automatically starts a deployment.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a href="https://docs.aws.amazon.com/apprunner/latest/api/API_ListOperations.html">ListOperations</a> call to track the operation\'s progress.</p>',
      successDescription: 'Success',
    })
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema),
  postXAmzTargetAppRunnerCreateVpcConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateVpcConnector',
      description:
        'Create an App Runner VPC connector resource. App Runner requires this resource when you want to associate your App Runner service to a custom Amazon Virtual Private Cloud (Amazon VPC).',
      successDescription: 'Success',
    })
    .input(CreateVpcConnectorRequestSchema)
    .output(CreateVpcConnectorResponseSchema),
  postXAmzTargetAppRunnerCreateVpcIngressConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
      description:
        'Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint.',
      successDescription: 'Success',
    })
    .input(CreateVpcIngressConnectionRequestSchema)
    .output(CreateVpcIngressConnectionResponseSchema),
  postXAmzTargetAppRunnerDeleteAutoScalingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
      description:
        "Delete an App Runner automatic scaling configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
      successDescription: 'Success',
    })
    .input(DeleteAutoScalingConfigurationRequestSchema)
    .output(DeleteAutoScalingConfigurationResponseSchema),
  postXAmzTargetAppRunnerDeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteConnection',
      description:
        'Delete an App Runner connection. You must first ensure that there are no running App Runner services that use this connection. If there are any, the <code>DeleteConnection</code> action fails.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionRequestSchema)
    .output(DeleteConnectionResponseSchema),
  postXAmzTargetAppRunnerDeleteObservabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
      description:
        "Delete an App Runner observability configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
      successDescription: 'Success',
    })
    .input(DeleteObservabilityConfigurationRequestSchema)
    .output(DeleteObservabilityConfigurationResponseSchema),
  postXAmzTargetAppRunnerDeleteService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteService',
      description:
        "<p>Delete an App Runner service.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p> <note> <p>Make sure that you don't have any active VPCIngressConnections associated with the service you want to delete. </p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema),
  postXAmzTargetAppRunnerDeleteVpcConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
      description:
        "Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services.",
      successDescription: 'Success',
    })
    .input(DeleteVpcConnectorRequestSchema)
    .output(DeleteVpcConnectorResponseSchema),
  postXAmzTargetAppRunnerDeleteVpcIngressConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
      description:
        "<p>Delete an App Runner VPC Ingress Connection resource that's associated with an App Runner service. The VPC Ingress Connection must be in one of the following states to be deleted: </p> <ul> <li> <p> <code>AVAILABLE</code> </p> </li> <li> <p> <code>FAILED_CREATION</code> </p> </li> <li> <p> <code>FAILED_UPDATE</code> </p> </li> <li> <p> <code>FAILED_DELETION</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(DeleteVpcIngressConnectionRequestSchema)
    .output(DeleteVpcIngressConnectionResponseSchema),
  postXAmzTargetAppRunnerDescribeAutoScalingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeAutoScalingConfiguration',
      description:
        'Return a full description of an App Runner automatic scaling configuration resource.',
      successDescription: 'Success',
    })
    .input(DescribeAutoScalingConfigurationRequestSchema)
    .output(DescribeAutoScalingConfigurationResponseSchema),
  postXAmzTargetAppRunnerDescribeCustomDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeCustomDomains',
      description:
        'Return a description of custom domain names that are associated with an App Runner service.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceArn: z.intersection(
          AppRunnerResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
            }),
        ),
      }),
    )
    .output(DescribeCustomDomainsResponseSchema),
  postXAmzTargetAppRunnerDescribeObservabilityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeObservabilityConfiguration',
      description:
        'Return a full description of an App Runner observability configuration resource.',
      successDescription: 'Success',
    })
    .input(DescribeObservabilityConfigurationRequestSchema)
    .output(DescribeObservabilityConfigurationResponseSchema),
  postXAmzTargetAppRunnerDescribeService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeService',
      description: 'Return a full description of an App Runner service.',
      successDescription: 'Success',
    })
    .input(DescribeServiceRequestSchema)
    .output(DescribeServiceResponseSchema),
  postXAmzTargetAppRunnerDescribeVpcConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
      description: 'Return a description of an App Runner VPC connector resource.',
      successDescription: 'Success',
    })
    .input(DescribeVpcConnectorRequestSchema)
    .output(DescribeVpcConnectorResponseSchema),
  postXAmzTargetAppRunnerDescribeVpcIngressConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
      description: 'Return a full description of an App Runner VPC Ingress Connection resource.',
      successDescription: 'Success',
    })
    .input(DescribeVpcIngressConnectionRequestSchema)
    .output(DescribeVpcIngressConnectionResponseSchema),
  postXAmzTargetAppRunnerDisassociateCustomDomain: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
      description:
        '<p>Disassociate a custom domain name from an App Runner service.</p> <p>Certificates tracking domain validity are associated with a custom domain and are stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide">AWS Certificate Manager (ACM)</a>. These certificates aren\'t deleted as part of this action. App Runner delays certificate deletion for 30 days after a domain is disassociated from your service.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateCustomDomainRequestSchema)
    .output(DisassociateCustomDomainResponseSchema),
  postXAmzTargetAppRunnerListAutoScalingConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListAutoScalingConfigurations',
      description:
        '<p>Returns a list of active App Runner automatic scaling configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListAutoScalingConfigurations</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AutoScalingConfigurationName: z
          .intersection(
            AutoScalingConfigurationNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the App Runner auto scaling configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
              }),
          )
          .exactOptional(),
        LatestOnly: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAutoScalingConfigurationsResponseSchema),
  postXAmzTargetAppRunnerListConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListConnections',
      description:
        'Returns a list of App Runner connections that are associated with your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConnectionName: z
          .intersection(
            ConnectionNameSchema,
            z
              .any()
              .meta({
                description:
                  "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConnectionsResponseSchema),
  postXAmzTargetAppRunnerListObservabilityConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListObservabilityConfigurations',
      description:
        '<p>Returns a list of active App Runner observability configurations in your Amazon Web Services account. You can query the revisions for a specific configuration name or the revisions for all active configurations in your account. You can optionally query only the latest revision of each requested name.</p> <p>To retrieve a full description of a particular configuration revision, call and provide one of the ARNs returned by <code>ListObservabilityConfigurations</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ObservabilityConfigurationName: z
          .intersection(
            ObservabilityConfigurationNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the App Runner observability configuration that you want to list. If specified, App Runner lists revisions that share this name. If not specified, App Runner returns revisions of all active configurations.',
              }),
          )
          .exactOptional(),
        LatestOnly: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Set to <code>true</code> to list only the latest revision for each requested configuration name.</p> <p>Set to <code>false</code> to list all revisions for each requested configuration name.</p> <p>Default: <code>true</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListObservabilityConfigurationsResponseSchema),
  postXAmzTargetAppRunnerListOperations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListOperations',
      description:
        '<p>Return a list of operations that occurred on an App Runner service.</p> <p>The resulting list of <a>OperationSummary</a> objects is sorted in reverse chronological order. The first object on the list represents the last started operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceArn: z.intersection(
          AppRunnerResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
            }),
        ),
      }),
    )
    .output(ListOperationsResponseSchema),
  postXAmzTargetAppRunnerListServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListServices',
      description:
        'Returns a list of running App Runner services in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServicesResponseSchema),
  postXAmzTargetAppRunnerListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListTagsForResource',
      description:
        'List tags that are associated with for an App Runner resource. The response contains a list of tag key-value pairs.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAppRunnerListVpcConnectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListVpcConnectors',
      description:
        'Returns a list of App Runner VPC connectors in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListVpcConnectorsResponseSchema),
  postXAmzTargetAppRunnerListVpcIngressConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ListVpcIngressConnections',
      description:
        'Return a list of App Runner VPC Ingress Connections in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            ListVpcIngressConnectionsFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVpcIngressConnectionsResponseSchema),
  postXAmzTargetAppRunnerPauseService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.PauseService',
      description:
        "<p>Pause an active App Runner service. App Runner reduces compute capacity for the service to zero and loses state (for example, ephemeral storage is removed).</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
      successDescription: 'Success',
    })
    .input(PauseServiceRequestSchema)
    .output(PauseServiceResponseSchema),
  postXAmzTargetAppRunnerResumeService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.ResumeService',
      description:
        "<p>Resume an active App Runner service. App Runner provisions compute capacity for the service.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
      successDescription: 'Success',
    })
    .input(ResumeServiceRequestSchema)
    .output(ResumeServiceResponseSchema),
  postXAmzTargetAppRunnerStartDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.StartDeployment',
      description:
        "<p>Initiate a manual deployment of the latest commit in a source code repository or the latest image in a source image repository to an App Runner service.</p> <p>For a source code repository, App Runner retrieves the commit and builds a Docker image. For a source image repository, App Runner retrieves the latest Docker image. In both cases, App Runner then deploys the new image to your service and starts a new container instance.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
      successDescription: 'Success',
    })
    .input(StartDeploymentRequestSchema)
    .output(StartDeploymentResponseSchema),
  postXAmzTargetAppRunnerTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.TagResource',
      description:
        'Add tags to, or update the tag values of, an App Runner resource. A tag is a key-value pair.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAppRunnerUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.UntagResource',
      description: 'Remove tags from an App Runner resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAppRunnerUpdateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.UpdateService',
      description:
        "<p>Update an App Runner service. You can update the source configuration and instance configuration of the service. You can also update the ARN of the auto scaling configuration resource that's associated with the service. However, you can't change the name or the encryption configuration of the service. These can be set only when you create the service.</p> <p>To update the tags applied to your service, use the separate actions <a>TagResource</a> and <a>UntagResource</a>.</p> <p>This is an asynchronous operation. On a successful call, you can use the returned <code>OperationId</code> and the <a>ListOperations</a> call to track the operation's progress.</p>",
      successDescription: 'Success',
    })
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema),
  postXAmzTargetAppRunnerUpdateVpcIngressConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
      description:
        '<p>Update an existing App Runner VPC Ingress Connection resource. The VPC Ingress Connection must be in one of the following states to be updated:</p> <ul> <li> <p> AVAILABLE </p> </li> <li> <p> FAILED_CREATION </p> </li> <li> <p> FAILED_UPDATE </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(UpdateVpcIngressConnectionRequestSchema)
    .output(UpdateVpcIngressConnectionResponseSchema),
}
