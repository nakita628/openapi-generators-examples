import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BooleanSchema,
  ContainerInstanceStatusSchema,
  CreateCapacityProviderRequestSchema,
  CreateCapacityProviderResponseSchema,
  CreateClusterRequestSchema,
  CreateClusterResponseSchema,
  CreateServiceRequestSchema,
  CreateServiceResponseSchema,
  CreateTaskSetRequestSchema,
  CreateTaskSetResponseSchema,
  DeleteAccountSettingRequestSchema,
  DeleteAccountSettingResponseSchema,
  DeleteAttributesRequestSchema,
  DeleteAttributesResponseSchema,
  DeleteCapacityProviderRequestSchema,
  DeleteCapacityProviderResponseSchema,
  DeleteClusterRequestSchema,
  DeleteClusterResponseSchema,
  DeleteServiceRequestSchema,
  DeleteServiceResponseSchema,
  DeleteTaskDefinitionsRequestSchema,
  DeleteTaskDefinitionsResponseSchema,
  DeleteTaskSetRequestSchema,
  DeleteTaskSetResponseSchema,
  DeregisterContainerInstanceRequestSchema,
  DeregisterContainerInstanceResponseSchema,
  DeregisterTaskDefinitionRequestSchema,
  DeregisterTaskDefinitionResponseSchema,
  DescribeCapacityProvidersRequestSchema,
  DescribeCapacityProvidersResponseSchema,
  DescribeClustersRequestSchema,
  DescribeClustersResponseSchema,
  DescribeContainerInstancesRequestSchema,
  DescribeContainerInstancesResponseSchema,
  DescribeServicesRequestSchema,
  DescribeServicesResponseSchema,
  DescribeTaskDefinitionRequestSchema,
  DescribeTaskDefinitionResponseSchema,
  DescribeTaskSetsRequestSchema,
  DescribeTaskSetsResponseSchema,
  DescribeTasksRequestSchema,
  DescribeTasksResponseSchema,
  DesiredStatusSchema,
  DiscoverPollEndpointRequestSchema,
  DiscoverPollEndpointResponseSchema,
  ExecuteCommandRequestSchema,
  ExecuteCommandResponseSchema,
  GetTaskProtectionRequestSchema,
  GetTaskProtectionResponseSchema,
  LaunchTypeSchema,
  ListAccountSettingsResponseSchema,
  ListAttributesResponseSchema,
  ListClustersResponseSchema,
  ListContainerInstancesResponseSchema,
  ListServicesByNamespaceResponseSchema,
  ListServicesResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListTaskDefinitionFamiliesResponseSchema,
  ListTaskDefinitionsResponseSchema,
  ListTasksResponseSchema,
  PutAccountSettingDefaultRequestSchema,
  PutAccountSettingDefaultResponseSchema,
  PutAccountSettingRequestSchema,
  PutAccountSettingResponseSchema,
  PutAttributesRequestSchema,
  PutAttributesResponseSchema,
  PutClusterCapacityProvidersRequestSchema,
  PutClusterCapacityProvidersResponseSchema,
  RegisterContainerInstanceRequestSchema,
  RegisterContainerInstanceResponseSchema,
  RegisterTaskDefinitionRequestSchema,
  RegisterTaskDefinitionResponseSchema,
  RunTaskRequestSchema,
  RunTaskResponseSchema,
  SchedulingStrategySchema,
  SettingNameSchema,
  SortOrderSchema,
  StartTaskRequestSchema,
  StartTaskResponseSchema,
  StopTaskRequestSchema,
  StopTaskResponseSchema,
  StringSchema,
  SubmitAttachmentStateChangesRequestSchema,
  SubmitAttachmentStateChangesResponseSchema,
  SubmitContainerStateChangeRequestSchema,
  SubmitContainerStateChangeResponseSchema,
  SubmitTaskStateChangeRequestSchema,
  SubmitTaskStateChangeResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TargetTypeSchema,
  TaskDefinitionFamilyStatusSchema,
  TaskDefinitionStatusSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateCapacityProviderRequestSchema,
  UpdateCapacityProviderResponseSchema,
  UpdateClusterRequestSchema,
  UpdateClusterResponseSchema,
  UpdateClusterSettingsRequestSchema,
  UpdateClusterSettingsResponseSchema,
  UpdateContainerAgentRequestSchema,
  UpdateContainerAgentResponseSchema,
  UpdateContainerInstancesStateRequestSchema,
  UpdateContainerInstancesStateResponseSchema,
  UpdateServicePrimaryTaskSetRequestSchema,
  UpdateServicePrimaryTaskSetResponseSchema,
  UpdateServiceRequestSchema,
  UpdateServiceResponseSchema,
  UpdateTaskProtectionRequestSchema,
  UpdateTaskProtectionResponseSchema,
  UpdateTaskSetRequestSchema,
  UpdateTaskSetResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCapacityProvider',
      description:
        '<p>Creates a new capacity provider. Capacity providers are associated with an Amazon ECS cluster and are used in capacity provider strategies to facilitate cluster auto scaling.</p> <p>Only capacity providers that use an Auto Scaling group can be created. Amazon ECS tasks on Fargate use the <code>FARGATE</code> and <code>FARGATE_SPOT</code> capacity providers. These providers are available to all accounts in the Amazon Web Services Regions that Fargate supports.</p>',
      successDescription: 'Success',
    })
    .input(CreateCapacityProviderRequestSchema)
    .output(CreateCapacityProviderResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCluster',
      description:
        '<p>Creates a new Amazon ECS cluster. By default, your account receives a <code>default</code> cluster when you launch your first container instance. However, you can create your own cluster with a unique name with the <code>CreateCluster</code> action.</p> <note> <p>When you call the <a>CreateCluster</a> API operation, Amazon ECS attempts to create the Amazon ECS service-linked role for your account. This is so that it can manage required resources in other Amazon Web Services services on your behalf. However, if the user that makes the call doesn\'t have permissions to create the service-linked role, it isn\'t created. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles for Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(CreateClusterRequestSchema)
    .output(CreateClusterResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateService',
      description:
        "<p>Runs and maintains your desired number of tasks from a specified task definition. If the number of tasks running in a service drops below the <code>desiredCount</code>, Amazon ECS runs another copy of the task in the specified cluster. To update an existing service, see the <a>UpdateService</a> action.</p> <note> <p>Starting April 15, 2023, Amazon Web Services will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p> </note> <p>In addition to maintaining the desired count of tasks in your service, you can optionally run your service behind one or more load balancers. The load balancers distribute traffic across the tasks that are associated with the service. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-load-balancing.html\">Service load balancing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Tasks for services that don't use a load balancer are considered healthy if they're in the <code>RUNNING</code> state. Tasks for services that use a load balancer are considered healthy if they're in the <code>RUNNING</code> state and are reported as healthy by the load balancer.</p> <p>There are two service scheduler strategies available:</p> <ul> <li> <p> <code>REPLICA</code> - The replica scheduling strategy places and maintains your desired number of tasks across your cluster. By default, the service scheduler spreads tasks across Availability Zones. You can use task placement strategies and constraints to customize task placement decisions. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html\">Service scheduler concepts</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> <li> <p> <code>DAEMON</code> - The daemon scheduling strategy deploys exactly one task on each active container instance that meets all of the task placement constraints that you specify in your cluster. The service scheduler also evaluates the task placement constraints for running tasks. It also stops tasks that don't meet the placement constraints. When using this strategy, you don't need to specify a desired number of tasks, a task placement strategy, or use Service Auto Scaling policies. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_services.html\">Service scheduler concepts</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> </ul> <p>You can optionally specify a deployment configuration for your service. The deployment is initiated by changing properties. For example, the deployment might be initiated by the task definition or by your desired count of a service. This is done with an <a>UpdateService</a> operation. The default value for a replica service for <code>minimumHealthyPercent</code> is 100%. The default value for a daemon service for <code>minimumHealthyPercent</code> is 0%.</p> <p>If a service uses the <code>ECS</code> deployment controller, the minimum healthy percent represents a lower limit on the number of tasks in a service that must remain in the <code>RUNNING</code> state during a deployment. Specifically, it represents it as a percentage of your desired number of tasks (rounded up to the nearest integer). This happens when any of your container instances are in the <code>DRAINING</code> state if the service contains tasks using the EC2 launch type. Using this parameter, you can deploy without using additional cluster capacity. For example, if you set your service to have desired number of four tasks and a minimum healthy percent of 50%, the scheduler might stop two existing tasks to free up cluster capacity before starting two new tasks. If they're in the <code>RUNNING</code> state, tasks for services that don't use a load balancer are considered healthy . If they're in the <code>RUNNING</code> state and reported as healthy by the load balancer, tasks for services that <i>do</i> use a load balancer are considered healthy . The default value for minimum healthy percent is 100%.</p> <p>If a service uses the <code>ECS</code> deployment controller, the <b>maximum percent</b> parameter represents an upper limit on the number of tasks in a service that are allowed in the <code>RUNNING</code> or <code>PENDING</code> state during a deployment. Specifically, it represents it as a percentage of the desired number of tasks (rounded down to the nearest integer). This happens when any of your container instances are in the <code>DRAINING</code> state if the service contains tasks using the EC2 launch type. Using this parameter, you can define the deployment batch size. For example, if your service has a desired number of four tasks and a maximum percent value of 200%, the scheduler may start four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available). The default value for maximum percent is 200%.</p> <p>If a service uses either the <code>CODE_DEPLOY</code> or <code>EXTERNAL</code> deployment controller types and tasks that use the EC2 launch type, the <b>minimum healthy percent</b> and <b>maximum percent</b> values are used only to define the lower and upper limit on the number of the tasks in the service that remain in the <code>RUNNING</code> state. This is while the container instances are in the <code>DRAINING</code> state. If the tasks in the service use the Fargate launch type, the minimum healthy percent and maximum percent values aren't used. This is the case even if they're currently visible when describing your service.</p> <p>When creating a service that uses the <code>EXTERNAL</code> deployment controller, you can specify only parameters that aren't controlled at the task set level. The only required parameter is the service name. You control your services using the <a>CreateTaskSet</a> operation. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html\">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When the service scheduler launches new tasks, it determines task placement. For information about task placement and task placement strategies, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement.html\">Amazon ECS task placement</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>",
      successDescription: 'Success',
    })
    .input(CreateServiceRequestSchema)
    .output(CreateServiceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113CreateTaskSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateTaskSet',
      description:
        'Create a task set in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(CreateTaskSetRequestSchema)
    .output(CreateTaskSetResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSetting: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAccountSetting',
      description:
        'Disables an account setting for a specified user, role, or the root user for an account.',
      successDescription: 'Success',
    })
    .input(DeleteAccountSettingRequestSchema)
    .output(DeleteAccountSettingResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAttributes',
      description: 'Deletes one or more custom attributes from an Amazon ECS resource.',
      successDescription: 'Success',
    })
    .input(DeleteAttributesRequestSchema)
    .output(DeleteAttributesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCapacityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCapacityProvider',
      description:
        "<p>Deletes the specified capacity provider.</p> <note> <p>The <code>FARGATE</code> and <code>FARGATE_SPOT</code> capacity providers are reserved and can't be deleted. You can disassociate them from a cluster using either the <a>PutClusterCapacityProviders</a> API or by deleting the cluster.</p> </note> <p>Prior to a capacity provider being deleted, the capacity provider must be removed from the capacity provider strategy from all services. The <a>UpdateService</a> API can be used to remove a capacity provider from a service's capacity provider strategy. When updating a service, the <code>forceNewDeployment</code> option can be used to ensure that any tasks using the Amazon EC2 instance capacity provided by the capacity provider are transitioned to use the capacity from the remaining capacity providers. Only capacity providers that aren't associated with a cluster can be deleted. To remove a capacity provider from a cluster, you can either use <a>PutClusterCapacityProviders</a> or delete the cluster.</p>",
      successDescription: 'Success',
    })
    .input(DeleteCapacityProviderRequestSchema)
    .output(DeleteCapacityProviderResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteCluster',
      description:
        "<p>Deletes the specified cluster. The cluster transitions to the <code>INACTIVE</code> state. Clusters with an <code>INACTIVE</code> status might remain discoverable in your account for a period of time. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> clusters persisting.</p> <p>You must deregister all container instances from this cluster before you may delete it. You can list the container instances in a cluster with <a>ListContainerInstances</a> and deregister them with <a>DeregisterContainerInstance</a>.</p>",
      successDescription: 'Success',
    })
    .input(DeleteClusterRequestSchema)
    .output(DeleteClusterResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteService',
      description:
        "<p>Deletes a specified service within a cluster. You can delete a service if you have no running tasks in it and the desired task count is zero. If the service is actively maintaining tasks, you can't delete it, and you must update the service to a desired task count of zero. For more information, see <a>UpdateService</a>.</p> <note> <p>When you delete a service, if there are still running tasks that require cleanup, the service status moves from <code>ACTIVE</code> to <code>DRAINING</code>, and the service is no longer visible in the console or in the <a>ListServices</a> API operation. After all tasks have transitioned to either <code>STOPPING</code> or <code>STOPPED</code> status, the service status moves from <code>DRAINING</code> to <code>INACTIVE</code>. Services in the <code>DRAINING</code> or <code>INACTIVE</code> status can still be viewed with the <a>DescribeServices</a> API operation. However, in the future, <code>INACTIVE</code> services may be cleaned up and purged from Amazon ECS record keeping, and <a>DescribeServices</a> calls on those services return a <code>ServiceNotFoundException</code> error.</p> </note> <important> <p>If you attempt to create a new service with the same name as an existing service in either <code>ACTIVE</code> or <code>DRAINING</code> status, you receive an error.</p> </important>",
      successDescription: 'Success',
    })
    .input(DeleteServiceRequestSchema)
    .output(DeleteServiceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteTaskDefinitions',
      description:
        "<p>Deletes one or more task definitions.</p> <p>You must deregister a task definition revision before you delete it. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeregisterTaskDefinition.html\">DeregisterTaskDefinition</a>.</p> <p>When you delete a task definition revision, it is immediately transitions from the <code>INACTIVE</code> to <code>DELETE_IN_PROGRESS</code>. Existing tasks and services that reference a <code>DELETE_IN_PROGRESS</code> task definition revision continue to run without disruption. Existing services that reference a <code>DELETE_IN_PROGRESS</code> task definition revision can still scale up or down by modifying the service's desired count.</p> <p>You can't use a <code>DELETE_IN_PROGRESS</code> task definition revision to run new tasks or create new services. You also can't update an existing service to reference a <code>DELETE_IN_PROGRESS</code> task definition revision.</p> <p> A task definition revision will stay in <code>DELETE_IN_PROGRESS</code> status until all the associated tasks and services have been terminated.</p> <p>When you delete all <code>INACTIVE</code> task definition revisions, the task definition name is not displayed in the console and not returned in the API. If a task definition revisions are in the <code>DELETE_IN_PROGRESS</code> state, the task definition name is displayed in the console and returned in the API. The task definition name is retained by Amazon ECS and the revision is incremented the next time you create a task definition with that name.</p>",
      successDescription: 'Success',
    })
    .input(DeleteTaskDefinitionsRequestSchema)
    .output(DeleteTaskDefinitionsResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteTaskSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteTaskSet',
      description:
        'Deletes a specified task set within a service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DeleteTaskSetRequestSchema)
    .output(DeleteTaskSetResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterContainerInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeregisterContainerInstance',
      description:
        "<p>Deregisters an Amazon ECS container instance from the specified cluster. This instance is no longer available to run tasks.</p> <p>If you intend to use the container instance for some other purpose after deregistration, we recommend that you stop all of the tasks running on the container instance before deregistration. That prevents any orphaned tasks from consuming resources.</p> <p>Deregistering a container instance removes the instance from a cluster, but it doesn't terminate the EC2 instance. If you are finished using the instance, be sure to terminate it in the Amazon EC2 console to stop billing.</p> <note> <p>If you terminate a running container instance, Amazon ECS automatically deregisters the instance from your cluster (stopped container instances or instances with disconnected agents aren't automatically deregistered when terminated).</p> </note>",
      successDescription: 'Success',
    })
    .input(DeregisterContainerInstanceRequestSchema)
    .output(DeregisterContainerInstanceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeregisterTaskDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeregisterTaskDefinition',
      description:
        "<p>Deregisters the specified task definition by family and revision. Upon deregistration, the task definition is marked as <code>INACTIVE</code>. Existing tasks and services that reference an <code>INACTIVE</code> task definition continue to run without disruption. Existing services that reference an <code>INACTIVE</code> task definition can still scale up or down by modifying the service's desired count. If you want to delete a task definition revision, you must first deregister the task definition revision.</p> <p>You can't use an <code>INACTIVE</code> task definition to run new tasks or create new services, and you can't update an existing service to reference an <code>INACTIVE</code> task definition. However, there may be up to a 10-minute window following deregistration where these restrictions have not yet taken effect.</p> <note> <p>At this time, <code>INACTIVE</code> task definitions remain discoverable in your account indefinitely. However, this behavior is subject to change in the future. We don't recommend that you rely on <code>INACTIVE</code> task definitions persisting beyond the lifecycle of any associated tasks and services.</p> </note> <p>You must deregister a task definition revision before you delete it. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_DeleteTaskDefinitions.html\">DeleteTaskDefinitions</a>.</p>",
      successDescription: 'Success',
    })
    .input(DeregisterTaskDefinitionRequestSchema)
    .output(DeregisterTaskDefinitionResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeCapacityProviders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeCapacityProviders',
      description: 'Describes one or more of your capacity providers.',
      successDescription: 'Success',
    })
    .input(DescribeCapacityProvidersRequestSchema)
    .output(DescribeCapacityProvidersResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeClusters',
      description: 'Describes one or more of your clusters.',
      successDescription: 'Success',
    })
    .input(DescribeClustersRequestSchema)
    .output(DescribeClustersResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeContainerInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeContainerInstances',
      description:
        'Describes one or more container instances. Returns metadata about each container instance requested.',
      successDescription: 'Success',
    })
    .input(DescribeContainerInstancesRequestSchema)
    .output(DescribeContainerInstancesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeServices',
      description: 'Describes the specified services running in your cluster.',
      successDescription: 'Success',
    })
    .input(DescribeServicesRequestSchema)
    .output(DescribeServicesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskDefinition',
      description:
        '<p>Describes a task definition. You can specify a <code>family</code> and <code>revision</code> to find information about a specific task definition, or you can simply specify the family to find the latest <code>ACTIVE</code> revision in that family.</p> <note> <p>You can only describe <code>INACTIVE</code> task definitions while an active task or service references them.</p> </note>',
      successDescription: 'Success',
    })
    .input(DescribeTaskDefinitionRequestSchema)
    .output(DescribeTaskDefinitionResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTaskSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTaskSets',
      description:
        'Describes the task sets in the specified cluster and service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(DescribeTaskSetsRequestSchema)
    .output(DescribeTaskSetsResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DescribeTasks',
      description:
        '<p>Describes a specified task or tasks.</p> <p>Currently, stopped tasks appear in the returned results for at least one hour.</p> <p>If you have tasks with tags, and then delete the cluster, the tagged tasks are returned in the response. If you create a new cluster with the same name as the deleted cluster, the tagged tasks are not included in the response.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTasksRequestSchema)
    .output(DescribeTasksResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Returns an endpoint for the Amazon ECS agent to poll for updates.</p>',
      successDescription: 'Success',
    })
    .input(DiscoverPollEndpointRequestSchema)
    .output(DiscoverPollEndpointResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ExecuteCommand',
      description:
        '<p>Runs a command remotely on a container within a task.</p> <p>If you use a condition key in your IAM policy to refine the conditions for the policy statement, for example limit the actions to a specific cluster, you receive an <code>AccessDeniedException</code> when there is a mismatch between the condition key value and the corresponding parameter value.</p> <p>For information about required permissions and considerations, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-exec.html">Using Amazon ECS Exec for debugging</a> in the <i>Amazon ECS Developer Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(ExecuteCommandRequestSchema)
    .output(ExecuteCommandResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
      description: 'Retrieves the protection status of tasks in an Amazon ECS service.',
      successDescription: 'Success',
    })
    .input(GetTaskProtectionRequestSchema)
    .output(GetTaskProtectionResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAccountSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAccountSettings',
      description: 'Lists the account settings for a specified principal.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            SettingNameSchema,
            z
              .any()
              .meta({
                description: 'The name of the account setting you want to list the settings for.',
              }),
          )
          .exactOptional(),
        value: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the account settings to filter results with. You must also specify an account setting name to use this parameter.',
              }),
          )
          .exactOptional(),
        principalArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The ARN of the principal, which can be a user, role, or the root user. If this field is omitted, the account settings are listed only for the authenticated user.</p> <note> <p>Federated users assume the account setting of the root user and can't have explicit account settings set for them.</p> </note>",
              }),
          )
          .exactOptional(),
        effectiveSettings: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "Determines whether to return the effective settings. If <code>true</code>, the account settings for the root user or the default setting for the <code>principalArn</code> are returned. If <code>false</code>, the account settings for the <code>principalArn</code> are returned if they're set. Otherwise, no account settings are returned.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAccountSettingsResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAttributes',
      description:
        'Lists the attributes for Amazon ECS resources within a specified target type and cluster. When you specify a target type and cluster, <code>ListAttributes</code> returns a list of attribute objects, one for each attribute on each resource. You can filter the list of results to a single attribute name to only return results that have that name. You can also filter the results by attribute name and value. You can do this, for example, to see which container instances in a cluster are running a Linux AMI (<code>ecs.os-type=linux</code>). ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        targetType: z.intersection(
          TargetTypeSchema,
          z.any().meta({ description: 'The type of the target to list attributes with.' }),
        ),
        attributeName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the attribute to filter the results with. ' }),
          )
          .exactOptional(),
        attributeValue: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAttributesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListClusters',
      description: 'Returns a list of existing clusters.',
      successDescription: 'Success',
    })
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListClustersResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListContainerInstances',
      description:
        'Returns a list of container instances in a specified cluster. You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements inside the <code>filter</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
              }),
          )
          .exactOptional(),
        status: z
          .intersection(
            ContainerInstanceStatusSchema,
            z
              .any()
              .meta({
                description:
                  "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListContainerInstancesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServices',
      description:
        'Returns a list of services. You can filter the results by cluster, launch type, and scheduling strategy.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        launchType: z
          .intersection(
            LaunchTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The launch type to use when filtering the <code>ListServices</code> results.',
              }),
          )
          .exactOptional(),
        schedulingStrategy: z
          .intersection(
            SchedulingStrategySchema,
            z
              .any()
              .meta({
                description:
                  'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListServicesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServicesByNamespace',
      description:
        'This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, <code>ListServices</code> can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use <code>ListServices</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        namespace: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            }),
        ),
      }),
    )
    .output(ListServicesByNamespaceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTagsForResource',
      description: 'List the tags for an Amazon ECS resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies',
      description:
        "<p>Returns a list of task definition families that are registered to your account. This list includes task definition families that no longer have any <code>ACTIVE</code> task definition revisions.</p> <p>You can filter out task definition families that don't contain any <code>ACTIVE</code> task definition revisions by setting the <code>status</code> parameter to <code>ACTIVE</code>. You can also filter the results with the <code>familyPrefix</code> parameter.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        familyPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
              }),
          )
          .exactOptional(),
        status: z
          .intersection(
            TaskDefinitionFamilyStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTaskDefinitionFamiliesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitions',
      description:
        'Returns a list of task definitions that are registered to your account. You can filter the results by family name with the <code>familyPrefix</code> parameter or by status with the <code>status</code> parameter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        familyPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
              }),
          )
          .exactOptional(),
        status: z
          .intersection(
            TaskDefinitionStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
              }),
          )
          .exactOptional(),
        sort: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTaskDefinitionsResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTasks',
      description:
        '<p>Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task.</p> <p>Recently stopped tasks might appear in the returned results. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        containerInstance: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
              }),
          )
          .exactOptional(),
        family: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
              }),
          )
          .exactOptional(),
        startedBy: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
              }),
          )
          .exactOptional(),
        serviceName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
              }),
          )
          .exactOptional(),
        desiredStatus: z
          .intersection(
            DesiredStatusSchema,
            z
              .any()
              .meta({
                description:
                  "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
              }),
          )
          .exactOptional(),
        launchType: z
          .intersection(
            LaunchTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The launch type to use when filtering the <code>ListTasks</code> results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTasksResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSetting: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSetting',
      description:
        '<p>Modifies an account setting. Account settings are set on a per-Region basis.</p> <p>If you change the root user account setting, the default settings are reset for users and roles that do not have specified individual account settings. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-account-settings.html">Account Settings</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When <code>serviceLongArnFormat</code>, <code>taskLongArnFormat</code>, or <code>containerInstanceLongArnFormat</code> are specified, the Amazon Resource Name (ARN) and resource ID format of the resource type for a specified user, role, or the root user for an account is affected. The opt-in and opt-out account setting must be set for each Amazon ECS resource separately. The ARN and resource ID format of a resource is defined by the opt-in status of the user or role that created the resource. You must turn on this setting to use Amazon ECS features such as resource tagging.</p> <p>When <code>awsvpcTrunking</code> is specified, the elastic network interface (ENI) limit for any new container instances that support the feature is changed. If <code>awsvpcTrunking</code> is turned on, any new container instances that support the feature are launched have the increased ENI limits available to them. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-eni.html">Elastic Network Interface Trunking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>When <code>containerInsights</code> is specified, the default setting indicating whether Amazon Web Services CloudWatch Container Insights is turned on for your clusters is changed. If <code>containerInsights</code> is turned on, any new clusters that are created will have Container Insights turned on unless you disable it during cluster creation. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cloudwatch-container-insights.html">CloudWatch Container Insights</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Amazon ECS is introducing tagging authorization for resource creation. Users must have permissions for actions that create the resource, such as <code>ecsCreateCluster</code>. If tags are specified when you create a resource, Amazon Web Services performs additional authorization to verify if users or roles have permissions to create tags. Therefore, you must grant explicit permissions to use the <code>ecs:TagResource</code> action. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/supported-iam-actions-tagging.html">Grant permission to tag resources on creation</a> in the <i>Amazon ECS Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutAccountSettingRequestSchema)
    .output(PutAccountSettingResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAccountSettingDefault: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault',
      description:
        'Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis.',
      successDescription: 'Success',
    })
    .input(PutAccountSettingDefaultRequestSchema)
    .output(PutAccountSettingDefaultResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAttributes',
      description:
        'Create or update an attribute on an Amazon ECS resource. If the attribute doesn\'t exist, it\'s created. If the attribute exists, its value is replaced with the specified value. To delete an attribute, use <a>DeleteAttributes</a>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(PutAttributesRequestSchema)
    .output(PutAttributesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113PutClusterCapacityProviders: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutClusterCapacityProviders',
      description:
        "<p>Modifies the available capacity providers and the default capacity provider strategy for a cluster.</p> <p>You must specify both the available capacity providers and a default capacity provider strategy for the cluster. If the specified cluster has existing capacity providers associated with it, you must specify all existing capacity providers in addition to any new ones you want to add. Any existing capacity providers that are associated with a cluster that are omitted from a <a>PutClusterCapacityProviders</a> API call will be disassociated with the cluster. You can only disassociate an existing capacity provider from a cluster if it's not being used by any existing tasks.</p> <p>When creating a service or running a task on a cluster, if no capacity provider or launch type is specified, then the cluster's default capacity provider strategy is used. We recommend that you define a default capacity provider strategy for your cluster. However, you must specify an empty array (<code>[]</code>) to bypass defining a default strategy.</p>",
      successDescription: 'Success',
    })
    .input(PutClusterCapacityProvidersRequestSchema)
    .output(PutClusterCapacityProvidersResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RegisterContainerInstance',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Registers an EC2 instance into the specified cluster. This instance becomes available to place containers on.</p>',
      successDescription: 'Success',
    })
    .input(RegisterContainerInstanceRequestSchema)
    .output(RegisterContainerInstanceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterTaskDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RegisterTaskDefinition',
      description:
        '<p>Registers a new task definition from the supplied <code>family</code> and <code>containerDefinitions</code>. Optionally, you can add data volumes to your containers with the <code>volumes</code> parameter. For more information about task definition parameters and defaults, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Amazon ECS Task Definitions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You can specify a role for your task with the <code>taskRoleArn</code> parameter. When you specify a role for a task, its containers can then use the latest versions of the CLI or SDKs to make API requests to the Amazon Web Services services that are specified in the policy that\'s associated with the role. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html">IAM Roles for Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You can specify a Docker networking mode for the containers in your task definition with the <code>networkMode</code> parameter. The available network modes correspond to those described in <a href="https://docs.docker.com/engine/reference/run/#/network-settings">Network settings</a> in the Docker run reference. If you specify the <code>awsvpc</code> network mode, the task is allocated an elastic network interface, and you must specify a <a>NetworkConfiguration</a> when you create a service or run a task with the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking.html">Task Networking</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterTaskDefinitionRequestSchema)
    .output(RegisterTaskDefinitionResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113RunTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RunTask',
      description:
        '<p>Starts a new task using the specified task definition.</p> <p>You can allow Amazon ECS to place tasks for you, or you can customize how Amazon ECS places tasks using placement constraints and placement strategies. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/scheduling_tasks.html">Scheduling Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>Alternatively, you can use <a>StartTask</a> to use your own scheduler or place tasks manually on specific container instances.</p> <note> <p>Starting April 15, 2023, Amazon Web Services will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p> </note> <p>The Amazon ECS API follows an eventual consistency model. This is because of the distributed nature of the system supporting the API. This means that the result of an API command you run that affects your Amazon ECS resources might not be immediately visible to all subsequent commands you run. Keep this in mind when you carry out an API command that immediately follows a previous API command.</p> <p>To manage eventual consistency, you can do the following:</p> <ul> <li> <p>Confirm the state of the resource before you run a command to modify it. Run the DescribeTasks command using an exponential backoff algorithm to ensure that you allow enough time for the previous command to propagate through the system. To do this, run the DescribeTasks command repeatedly, starting with a couple of seconds of wait time and increasing gradually up to five minutes of wait time.</p> </li> <li> <p>Add wait time between subsequent commands, even if the DescribeTasks command returns an accurate response. Apply an exponential backoff algorithm starting with a couple of seconds of wait time, and increase gradually up to about five minutes of wait time.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(RunTaskRequestSchema)
    .output(RunTaskResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113StartTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.StartTask',
      description:
        '<p>Starts a new task from the specified task definition on the specified container instance or instances.</p> <note> <p>Starting April 15, 2023, Amazon Web Services will not onboard new customers to Amazon Elastic Inference (EI), and will help current customers migrate their workloads to options that offer better price and performance. After April 15, 2023, new customers will not be able to launch instances with Amazon EI accelerators in Amazon SageMaker, Amazon ECS, or Amazon EC2. However, customers who have used Amazon EI at least once during the past 30-day period are considered current customers and will be able to continue using the service. </p> </note> <p>Alternatively, you can use <a>RunTask</a> to place tasks for you. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/scheduling_tasks.html">Scheduling Tasks</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(StartTaskRequestSchema)
    .output(StartTaskResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113StopTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.StopTask',
      description:
        '<p>Stops a running task. Any tags associated with the task will be deleted.</p> <p>When <a>StopTask</a> is called on a task, the equivalent of <code>docker stop</code> is issued to the containers running in the task. This results in a <code>SIGTERM</code> value and a default 30-second timeout, after which the <code>SIGKILL</code> value is sent and the containers are forcibly stopped. If the container handles the <code>SIGTERM</code> value gracefully and exits within 30 seconds from receiving it, no <code>SIGKILL</code> value is sent.</p> <note> <p>The default 30-second timeout can be configured on the Amazon ECS container agent with the <code>ECS_CONTAINER_STOP_TIMEOUT</code> variable. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS Container Agent Configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(StopTaskRequestSchema)
    .output(StopTaskResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChanges: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that an attachment changed states.</p>',
      successDescription: 'Success',
    })
    .input(SubmitAttachmentStateChangesRequestSchema)
    .output(SubmitAttachmentStateChangesResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChange: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a container changed states.</p>',
      successDescription: 'Success',
    })
    .input(SubmitContainerStateChangeRequestSchema)
    .output(SubmitContainerStateChangeResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChange: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a task changed states.</p>',
      successDescription: 'Success',
    })
    .input(SubmitTaskStateChangeRequestSchema)
    .output(SubmitTaskStateChangeResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.TagResource',
      description:
        "Associates the specified tags to a resource with the specified <code>resourceArn</code>. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags that are associated with that resource are deleted as well.",
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UntagResource',
      description: 'Deletes specified tags from a resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider',
      description: 'Modifies the parameters for a capacity provider.',
      successDescription: 'Success',
    })
    .input(UpdateCapacityProviderRequestSchema)
    .output(UpdateCapacityProviderResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCluster',
      description: 'Updates the cluster.',
      successDescription: 'Success',
    })
    .input(UpdateClusterRequestSchema)
    .output(UpdateClusterResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateClusterSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateClusterSettings',
      description: 'Modifies the settings to use for a cluster.',
      successDescription: 'Success',
    })
    .input(UpdateClusterSettingsRequestSchema)
    .output(UpdateClusterSettingsResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerAgent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerAgent',
      description:
        '<p>Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn\'t interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system.</p> <note> <p>The <code>UpdateContainerAgent</code> API isn\'t supported for container instances using the Amazon ECS-optimized Amazon Linux 2 (arm64) AMI. To update the container agent, you can update the <code>ecs-init</code> package. This updates the agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/agent-update-ecs-ami.html">Updating the Amazon ECS container agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note> <note> <p>Agent updates with the <code>UpdateContainerAgent</code> API operation do not apply to Windows container instances. We recommend that you launch new container instances to update the agent version in your Windows clusters.</p> </note> <p>The <code>UpdateContainerAgent</code> API requires an Amazon ECS-optimized AMI or Amazon Linux AMI with the <code>ecs-init</code> service installed and running. For help updating the Amazon ECS container agent on other operating systems, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html#manually_update_agent">Manually updating the Amazon ECS container agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateContainerAgentRequestSchema)
    .output(UpdateContainerAgentResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateContainerInstancesState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
      description:
        "<p>Modifies the status of an Amazon ECS container instance.</p> <p>Once a container instance has reached an <code>ACTIVE</code> state, you can change the status of a container instance to <code>DRAINING</code> to manually remove an instance from a cluster, for example to perform system updates, update the Docker daemon, or scale down the cluster size.</p> <important> <p>A container instance can't be changed to <code>DRAINING</code> until it has reached an <code>ACTIVE</code> status. If the instance is in any other status, an error will be received.</p> </important> <p>When you set a container instance to <code>DRAINING</code>, Amazon ECS prevents new tasks from being scheduled for placement on the container instance and replacement service tasks are started on other container instances in the cluster if the resources are available. Service tasks on the container instance that are in the <code>PENDING</code> state are stopped immediately.</p> <p>Service tasks on the container instance that are in the <code>RUNNING</code> state are stopped and replaced according to the service's deployment configuration parameters, <code>minimumHealthyPercent</code> and <code>maximumPercent</code>. You can change the deployment configuration of your service using <a>UpdateService</a>.</p> <ul> <li> <p>If <code>minimumHealthyPercent</code> is below 100%, the scheduler can ignore <code>desiredCount</code> temporarily during task replacement. For example, <code>desiredCount</code> is four tasks, a minimum of 50% allows the scheduler to stop two existing tasks before starting two new tasks. If the minimum is 100%, the service scheduler can't remove existing tasks until the replacement tasks are considered healthy. Tasks for services that do not use a load balancer are considered healthy if they're in the <code>RUNNING</code> state. Tasks for services that use a load balancer are considered healthy if they're in the <code>RUNNING</code> state and are reported as healthy by the load balancer.</p> </li> <li> <p>The <code>maximumPercent</code> parameter represents an upper limit on the number of running tasks during task replacement. You can use this to define the replacement batch size. For example, if <code>desiredCount</code> is four tasks, a maximum of 200% starts four new tasks before stopping the four tasks to be drained, provided that the cluster resources required to do this are available. If the maximum is 100%, then replacement tasks can't start until the draining tasks have stopped.</p> </li> </ul> <p>Any <code>PENDING</code> or <code>RUNNING</code> tasks that do not belong to a service aren't affected. You must wait for them to finish or stop them manually.</p> <p>A container instance has completed draining when it has no more <code>RUNNING</code> tasks. You can verify this using <a>ListTasks</a>.</p> <p>When a container instance has been drained, you can set a container instance to <code>ACTIVE</code> status and once it has reached that status the Amazon ECS scheduler can begin scheduling tasks on the instance again.</p>",
      successDescription: 'Success',
    })
    .input(UpdateContainerInstancesStateRequestSchema)
    .output(UpdateContainerInstancesStateResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateService: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateService',
      description:
        "<p>Modifies the parameters of a service.</p> <p>For services using the rolling update (<code>ECS</code>) you can update the desired count, deployment configuration, network configuration, load balancers, service registries, enable ECS managed tags option, propagate tags option, task placement constraints and strategies, and task definition. When you update any of these parameters, Amazon ECS starts new tasks with the new configuration. </p> <p>For services using the blue/green (<code>CODE_DEPLOY</code>) deployment controller, only the desired count, deployment configuration, health check grace period, task placement constraints and strategies, enable ECS managed tags option, and propagate tags can be updated using this API. If the network configuration, platform version, task definition, or load balancer need to be updated, create a new CodeDeploy deployment. For more information, see <a href=\"https://docs.aws.amazon.com/codedeploy/latest/APIReference/API_CreateDeployment.html\">CreateDeployment</a> in the <i>CodeDeploy API Reference</i>.</p> <p>For services using an external deployment controller, you can update only the desired count, task placement constraints and strategies, health check grace period, enable ECS managed tags option, and propagate tags option, using this API. If the launch type, load balancer, network configuration, platform version, or task definition need to be updated, create a new task set For more information, see <a>CreateTaskSet</a>.</p> <p>You can add to or subtract from the number of instantiations of a task definition in a service by specifying the cluster that the service is running in and a new <code>desiredCount</code> parameter.</p> <p>If you have updated the Docker image of your application, you can create a new task definition with that image and deploy it to your service. The service scheduler uses the minimum healthy percent and maximum percent parameters (in the service's deployment configuration) to determine the deployment strategy.</p> <note> <p>If your updated Docker image uses the same tag as what is in the existing task definition for your service (for example, <code>my_image:latest</code>), you don't need to create a new revision of your task definition. You can update the service using the <code>forceNewDeployment</code> option. The new tasks launched by the deployment pull the current image/tag combination from your repository when they start.</p> </note> <p>You can also update the deployment configuration of a service. When a deployment is triggered by updating the task definition of a service, the service scheduler uses the deployment configuration parameters, <code>minimumHealthyPercent</code> and <code>maximumPercent</code>, to determine the deployment strategy.</p> <ul> <li> <p>If <code>minimumHealthyPercent</code> is below 100%, the scheduler can ignore <code>desiredCount</code> temporarily during a deployment. For example, if <code>desiredCount</code> is four tasks, a minimum of 50% allows the scheduler to stop two existing tasks before starting two new tasks. Tasks for services that don't use a load balancer are considered healthy if they're in the <code>RUNNING</code> state. Tasks for services that use a load balancer are considered healthy if they're in the <code>RUNNING</code> state and are reported as healthy by the load balancer.</p> </li> <li> <p>The <code>maximumPercent</code> parameter represents an upper limit on the number of running tasks during a deployment. You can use it to define the deployment batch size. For example, if <code>desiredCount</code> is four tasks, a maximum of 200% starts four new tasks before stopping the four older tasks (provided that the cluster resources required to do this are available).</p> </li> </ul> <p>When <a>UpdateService</a> stops a task during a deployment, the equivalent of <code>docker stop</code> is issued to the containers running in the task. This results in a <code>SIGTERM</code> and a 30-second timeout. After this, <code>SIGKILL</code> is sent and the containers are forcibly stopped. If the container handles the <code>SIGTERM</code> gracefully and exits within 30 seconds from receiving it, no <code>SIGKILL</code> is sent.</p> <p>When the service scheduler launches new tasks, it determines task placement in your cluster with the following logic.</p> <ul> <li> <p>Determine which of the container instances in your cluster can support your service's task definition. For example, they have the required CPU, memory, ports, and container instance attributes.</p> </li> <li> <p>By default, the service scheduler attempts to balance tasks across Availability Zones in this manner even though you can choose a different placement strategy.</p> <ul> <li> <p>Sort the valid container instances by the fewest number of running tasks for this service in the same Availability Zone as the instance. For example, if zone A has one running service task and zones B and C each have zero, valid container instances in either zone B or C are considered optimal for placement.</p> </li> <li> <p>Place the new service task on a valid container instance in an optimal Availability Zone (based on the previous steps), favoring container instances with the fewest number of running tasks for this service.</p> </li> </ul> </li> </ul> <p>When the service scheduler stops running tasks, it attempts to maintain balance across the Availability Zones in your cluster using the following logic: </p> <ul> <li> <p>Sort the container instances by the largest number of running tasks for this service in the same Availability Zone as the instance. For example, if zone A has one running service task and zones B and C each have two, container instances in either zone B or C are considered optimal for termination.</p> </li> <li> <p>Stop the task on a container instance in an optimal Availability Zone (based on the previous steps), favoring container instances with the largest number of running tasks for this service.</p> </li> </ul> <note> <p>You must have a service-linked role when you update any of the following service properties:</p> <ul> <li> <p> <code>loadBalancers</code>,</p> </li> <li> <p> <code>serviceRegistries</code> </p> </li> </ul> <p>For more information about the role see the <code>CreateService</code> request parameter <a href=\"https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CreateService.html#ECS-CreateService-request-role\"> <code>role</code> </a>. </p> </note>",
      successDescription: 'Success',
    })
    .input(UpdateServiceRequestSchema)
    .output(UpdateServiceResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateServicePrimaryTaskSet',
      description:
        'Modifies which task set in a service is the primary task set. Any parameters that are updated on the primary task set in a service will transition to the service. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(UpdateServicePrimaryTaskSetRequestSchema)
    .output(UpdateServicePrimaryTaskSetResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskProtection',
      description:
        '<p>Updates the protection status of a task. You can set <code>protectionEnabled</code> to <code>true</code> to protect your task from termination during scale-in events from <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html">Service Autoscaling</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">deployments</a>.</p> <p>Task-protection, by default, expires after 2 hours at which point Amazon ECS clears the <code>protectionEnabled</code> property making the task eligible for termination by a subsequent scale-in event.</p> <p>You can specify a custom expiration period for task protection from 1 minute to up to 2,880 minutes (48 hours). To specify the custom expiration period, set the <code>expiresInMinutes</code> property. The <code>expiresInMinutes</code> property is always reset when you invoke this operation for a task that already has <code>protectionEnabled</code> set to <code>true</code>. You can keep extending the protection expiration period of a task by invoking this operation repeatedly.</p> <p>To learn more about Amazon ECS task protection, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection.html">Task scale-in protection</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p> <note> <p>This operation is only supported for tasks belonging to an Amazon ECS service. Invoking this operation for a standalone task will result in an <code>TASK_NOT_VALID</code> failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a>.</p> </note> <important> <p>If you prefer to set task protection from within the container, we recommend using the <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-scale-in-protection-endpoint.html">Task scale-in protection endpoint</a>.</p> </important>',
      successDescription: 'Success',
    })
    .input(UpdateTaskProtectionRequestSchema)
    .output(UpdateTaskProtectionResponseSchema),
  postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateTaskSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateTaskSet',
      description:
        'Modifies a task set. This is used when a service uses the <code>EXTERNAL</code> deployment controller type. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS Deployment Types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(UpdateTaskSetRequestSchema)
    .output(UpdateTaskSetResponseSchema),
}
