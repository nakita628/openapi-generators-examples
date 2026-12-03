import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssignInstanceRequestSchema,
  AssignVolumeRequestSchema,
  AssociateElasticIpRequestSchema,
  AttachElasticLoadBalancerRequestSchema,
  CloneStackRequestSchema,
  CloneStackResultSchema,
  CreateAppRequestSchema,
  CreateAppResultSchema,
  CreateDeploymentRequestSchema,
  CreateDeploymentResultSchema,
  CreateInstanceRequestSchema,
  CreateInstanceResultSchema,
  CreateLayerRequestSchema,
  CreateLayerResultSchema,
  CreateStackRequestSchema,
  CreateStackResultSchema,
  CreateUserProfileRequestSchema,
  CreateUserProfileResultSchema,
  DeleteAppRequestSchema,
  DeleteInstanceRequestSchema,
  DeleteLayerRequestSchema,
  DeleteStackRequestSchema,
  DeleteUserProfileRequestSchema,
  DeregisterEcsClusterRequestSchema,
  DeregisterElasticIpRequestSchema,
  DeregisterInstanceRequestSchema,
  DeregisterRdsDbInstanceRequestSchema,
  DeregisterVolumeRequestSchema,
  DescribeAgentVersionsRequestSchema,
  DescribeAgentVersionsResultSchema,
  DescribeAppsRequestSchema,
  DescribeAppsResultSchema,
  DescribeCommandsRequestSchema,
  DescribeCommandsResultSchema,
  DescribeDeploymentsRequestSchema,
  DescribeDeploymentsResultSchema,
  DescribeEcsClustersResultSchema,
  DescribeElasticIpsRequestSchema,
  DescribeElasticIpsResultSchema,
  DescribeElasticLoadBalancersRequestSchema,
  DescribeElasticLoadBalancersResultSchema,
  DescribeInstancesRequestSchema,
  DescribeInstancesResultSchema,
  DescribeLayersRequestSchema,
  DescribeLayersResultSchema,
  DescribeLoadBasedAutoScalingRequestSchema,
  DescribeLoadBasedAutoScalingResultSchema,
  DescribeMyUserProfileResultSchema,
  DescribeOperatingSystemsResponseSchema,
  DescribePermissionsRequestSchema,
  DescribePermissionsResultSchema,
  DescribeRaidArraysRequestSchema,
  DescribeRaidArraysResultSchema,
  DescribeRdsDbInstancesRequestSchema,
  DescribeRdsDbInstancesResultSchema,
  DescribeServiceErrorsRequestSchema,
  DescribeServiceErrorsResultSchema,
  DescribeStackProvisioningParametersRequestSchema,
  DescribeStackProvisioningParametersResultSchema,
  DescribeStackSummaryRequestSchema,
  DescribeStackSummaryResultSchema,
  DescribeStacksRequestSchema,
  DescribeStacksResultSchema,
  DescribeTimeBasedAutoScalingRequestSchema,
  DescribeTimeBasedAutoScalingResultSchema,
  DescribeUserProfilesRequestSchema,
  DescribeUserProfilesResultSchema,
  DescribeVolumesRequestSchema,
  DescribeVolumesResultSchema,
  DetachElasticLoadBalancerRequestSchema,
  DisassociateElasticIpRequestSchema,
  GetHostnameSuggestionRequestSchema,
  GetHostnameSuggestionResultSchema,
  GrantAccessRequestSchema,
  GrantAccessResultSchema,
  ListTagsRequestSchema,
  ListTagsResultSchema,
  RebootInstanceRequestSchema,
  RegisterEcsClusterRequestSchema,
  RegisterEcsClusterResultSchema,
  RegisterElasticIpRequestSchema,
  RegisterElasticIpResultSchema,
  RegisterInstanceRequestSchema,
  RegisterInstanceResultSchema,
  RegisterRdsDbInstanceRequestSchema,
  RegisterVolumeRequestSchema,
  RegisterVolumeResultSchema,
  SetLoadBasedAutoScalingRequestSchema,
  SetPermissionRequestSchema,
  SetTimeBasedAutoScalingRequestSchema,
  StartInstanceRequestSchema,
  StartStackRequestSchema,
  StopInstanceRequestSchema,
  StopStackRequestSchema,
  StringSchema,
  StringsSchema,
  TagResourceRequestSchema,
  UnassignInstanceRequestSchema,
  UnassignVolumeRequestSchema,
  UntagResourceRequestSchema,
  UpdateAppRequestSchema,
  UpdateElasticIpRequestSchema,
  UpdateInstanceRequestSchema,
  UpdateLayerRequestSchema,
  UpdateMyUserProfileRequestSchema,
  UpdateRdsDbInstanceRequestSchema,
  UpdateStackRequestSchema,
  UpdateUserProfileRequestSchema,
  UpdateVolumeRequestSchema,
} from './components'

export const contract = {
  postXAmzTargetOpsWorks20130218AssignInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.AssignInstance',
      description:
        '<p>Assign a registered instance to a layer.</p> <ul> <li> <p>You can assign registered on-premises instances to any layer type.</p> </li> <li> <p>You can assign registered Amazon EC2 instances only to custom layers.</p> </li> <li> <p>You cannot use this action with instances that were created with AWS OpsWorks Stacks.</p> </li> </ul> <p> <b>Required Permissions</b>: To use this action, an AWS Identity and Access Management (IAM) user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssignInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218AssignVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.AssignVolume',
      description:
        '<p>Assigns one of the stack\'s registered Amazon EBS volumes to a specified instance. The volume must first be registered with the stack by calling <a>RegisterVolume</a>. After you register the volume, you must call <a>UpdateVolume</a> to specify a mount point before calling <code>AssignVolume</code>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssignVolumeRequestSchema),
  postXAmzTargetOpsWorks20130218AssociateElasticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp',
      description:
        '<p>Associates one of the stack\'s registered Elastic IP addresses with a specified instance. The address must first be registered with the stack by calling <a>RegisterElasticIp</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateElasticIpRequestSchema),
  postXAmzTargetOpsWorks20130218AttachElasticLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.AttachElasticLoadBalancer',
      description:
        '<p>Attaches an Elastic Load Balancing load balancer to a specified layer. AWS OpsWorks Stacks does not support Application Load Balancer. You can only use Classic Load Balancer with AWS OpsWorks Stacks. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/layers-elb.html">Elastic Load Balancing</a>.</p> <note> <p>You must create the Elastic Load Balancing instance separately, by using the Elastic Load Balancing console, API, or CLI. For more information, see <a href="https://docs.aws.amazon.com/ElasticLoadBalancing/latest/DeveloperGuide/Welcome.html"> Elastic Load Balancing Developer Guide</a>.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(AttachElasticLoadBalancerRequestSchema),
  postXAmzTargetOpsWorks20130218CloneStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CloneStack',
      description:
        '<p>Creates a clone of a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-cloning.html">Clone a Stack</a>. By default, all parameters are set to the values used by the parent stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CloneStackRequestSchema)
    .output(CloneStackResultSchema),
  postXAmzTargetOpsWorks20130218CreateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateApp',
      description:
        '<p>Creates an app for a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-creating.html">Creating Apps</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateAppRequestSchema)
    .output(CreateAppResultSchema),
  postXAmzTargetOpsWorks20130218CreateDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateDeployment',
      description:
        '<p>Runs deployment or stack commands. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-deploying.html">Deploying Apps</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-commands.html">Run Stack Commands</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateDeploymentRequestSchema)
    .output(CreateDeploymentResultSchema),
  postXAmzTargetOpsWorks20130218CreateInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateInstance',
      description:
        '<p>Creates an instance in a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html">Adding an Instance to a Layer</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateInstanceRequestSchema)
    .output(CreateInstanceResultSchema),
  postXAmzTargetOpsWorks20130218CreateLayer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateLayer',
      description:
        '<p>Creates a layer. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-create.html">How to Create a Layer</a>.</p> <note> <p>You should use <b>CreateLayer</b> for noncustom layer types such as PHP App Server only if the stack does not have an existing layer of that type. A stack can have at most one instance of each noncustom layer; if you attempt to create a second instance, <b>CreateLayer</b> fails. A stack can have an arbitrary number of custom layers, so you can call <b>CreateLayer</b> as many times as you like for that layer type.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateLayerRequestSchema)
    .output(CreateLayerResultSchema),
  postXAmzTargetOpsWorks20130218CreateStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateStack',
      description:
        '<p>Creates a new stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-edit.html">Create a New Stack</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateStackRequestSchema)
    .output(CreateStackResultSchema),
  postXAmzTargetOpsWorks20130218CreateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.CreateUserProfile',
      description:
        '<p>Creates a new user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateUserProfileRequestSchema)
    .output(CreateUserProfileResultSchema),
  postXAmzTargetOpsWorks20130218DeleteApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeleteApp',
      description:
        '<p>Deletes a specified app.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteAppRequestSchema),
  postXAmzTargetOpsWorks20130218DeleteInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeleteInstance',
      description:
        '<p>Deletes a specified instance, which terminates the associated Amazon EC2 instance. You must stop an instance before you can delete it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-delete.html">Deleting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218DeleteLayer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeleteLayer',
      description:
        '<p>Deletes a specified layer. You must first stop and then delete all associated instances or unassign registered instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-delete.html">How to Delete a Layer</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteLayerRequestSchema),
  postXAmzTargetOpsWorks20130218DeleteStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeleteStack',
      description:
        '<p>Deletes a specified stack. You must first delete all instances, layers, and apps or deregister registered instances. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-shutting.html">Shut Down a Stack</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteStackRequestSchema),
  postXAmzTargetOpsWorks20130218DeleteUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile',
      description:
        '<p>Deletes a user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteUserProfileRequestSchema),
  postXAmzTargetOpsWorks20130218DeregisterEcsCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster',
      description:
        '<p>Deregisters a specified Amazon ECS cluster from a stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-ecscluster.html#workinglayers-ecscluster-delete"> Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeregisterEcsClusterRequestSchema),
  postXAmzTargetOpsWorks20130218DeregisterElasticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterElasticIp',
      description:
        '<p>Deregisters a specified Elastic IP address. The address can then be registered by another stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeregisterElasticIpRequestSchema),
  postXAmzTargetOpsWorks20130218DeregisterInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterInstance',
      description:
        '<p>Deregister a registered Amazon EC2 or on-premises instance. This action removes the instance from the stack and returns it to your control. This action cannot be used with instances that were created with AWS OpsWorks Stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeregisterInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218DeregisterRdsDbInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance',
      description:
        '<p>Deregisters an Amazon RDS instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeregisterRdsDbInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218DeregisterVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterVolume',
      description:
        '<p>Deregisters an Amazon EBS volume. The volume can then be registered by another stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DeregisterVolumeRequestSchema),
  postXAmzTargetOpsWorks20130218DescribeAgentVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
      description:
        'Describes the available AWS OpsWorks Stacks agent versions. You must specify a stack ID or a configuration manager. <code>DescribeAgentVersions</code> returns a list of available agent versions for the specified stack or configuration manager.',
      successDescription: 'Success',
    })
    .input(DescribeAgentVersionsRequestSchema)
    .output(DescribeAgentVersionsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeApps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeApps',
      description:
        '<p>Requests a description of a specified set of apps.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeAppsRequestSchema)
    .output(DescribeAppsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeCommands: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeCommands',
      description:
        '<p>Describes the results of specified commands.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeCommandsRequestSchema)
    .output(DescribeCommandsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeDeployments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeDeployments',
      description:
        '<p>Requests a description of a specified set of deployments.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeDeploymentsRequestSchema)
    .output(DescribeDeploymentsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeEcsClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeEcsClusters',
      description:
        '<p>Describes Amazon ECS clusters that are registered with a stack. If you specify only a stack ID, you can use the <code>MaxResults</code> and <code>NextToken</code> parameters to paginate the response. However, AWS OpsWorks Stacks currently supports only one cluster per layer, so the result set has a maximum of one element.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permission. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EcsClusterArns: z
          .intersection(
            StringsSchema,
            z.any().meta({ description: 'A list of ARNs, one for each cluster to be described.' }),
          )
          .exactOptional(),
        StackId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEcsClustersResultSchema),
  postXAmzTargetOpsWorks20130218DescribeElasticIps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticIps',
      description:
        '<p>Describes <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP addresses</a>.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeElasticIpsRequestSchema)
    .output(DescribeElasticIpsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeElasticLoadBalancers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeElasticLoadBalancers',
      description:
        '<p>Describes a stack\'s Elastic Load Balancing instances.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeElasticLoadBalancersRequestSchema)
    .output(DescribeElasticLoadBalancersResultSchema),
  postXAmzTargetOpsWorks20130218DescribeInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeInstances',
      description:
        '<p>Requests a description of a set of instances.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeInstancesRequestSchema)
    .output(DescribeInstancesResultSchema),
  postXAmzTargetOpsWorks20130218DescribeLayers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeLayers',
      description:
        '<p>Requests a description of one or more layers in a specified stack.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeLayersRequestSchema)
    .output(DescribeLayersResultSchema),
  postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
      description:
        '<p>Describes load-based auto scaling configurations for specified layers.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeLoadBasedAutoScalingRequestSchema)
    .output(DescribeLoadBasedAutoScalingResultSchema),
  postXAmzTargetOpsWorks20130218DescribeMyUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
      description:
        '<p>Describes a user\'s SSH information.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .output(DescribeMyUserProfileResultSchema),
  postXAmzTargetOpsWorks20130218DescribeOperatingSystems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
      description: 'Describes the operating systems that are supported by AWS OpsWorks Stacks.',
      successDescription: 'Success',
    })
    .output(DescribeOperatingSystemsResponseSchema),
  postXAmzTargetOpsWorks20130218DescribePermissions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribePermissions',
      description:
        '<p>Describes the permissions for a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribePermissionsRequestSchema)
    .output(DescribePermissionsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeRaidArrays: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays',
      description:
        '<p>Describe an instance\'s RAID arrays.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeRaidArraysRequestSchema)
    .output(DescribeRaidArraysResultSchema),
  postXAmzTargetOpsWorks20130218DescribeRdsDbInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances',
      description:
        '<p>Describes Amazon RDS instances.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      successDescription: 'Success',
    })
    .input(DescribeRdsDbInstancesRequestSchema)
    .output(DescribeRdsDbInstancesResultSchema),
  postXAmzTargetOpsWorks20130218DescribeServiceErrors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors',
      description:
        '<p>Describes AWS OpsWorks Stacks service errors.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      successDescription: 'Success',
    })
    .input(DescribeServiceErrorsRequestSchema)
    .output(DescribeServiceErrorsResultSchema),
  postXAmzTargetOpsWorks20130218DescribeStackProvisioningParameters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
      description:
        '<p>Requests a description of a stack\'s provisioning parameters.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeStackProvisioningParametersRequestSchema)
    .output(DescribeStackProvisioningParametersResultSchema),
  postXAmzTargetOpsWorks20130218DescribeStackSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary',
      description:
        '<p>Describes the number of layers and apps in a specified stack, and the number of instances in each state, such as <code>running_setup</code> or <code>online</code>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeStackSummaryRequestSchema)
    .output(DescribeStackSummaryResultSchema),
  postXAmzTargetOpsWorks20130218DescribeStacks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeStacks',
      description:
        '<p>Requests a description of one or more stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeStacksRequestSchema)
    .output(DescribeStacksResultSchema),
  postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
      description:
        '<p>Describes time-based auto scaling configurations for specified instances.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeTimeBasedAutoScalingRequestSchema)
    .output(DescribeTimeBasedAutoScalingResultSchema),
  postXAmzTargetOpsWorks20130218DescribeUserProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeUserProfiles',
      description:
        '<p>Describe specified users.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeUserProfilesRequestSchema)
    .output(DescribeUserProfilesResultSchema),
  postXAmzTargetOpsWorks20130218DescribeVolumes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DescribeVolumes',
      description:
        '<p>Describes an instance\'s Amazon EBS volumes.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DescribeVolumesRequestSchema)
    .output(DescribeVolumesResultSchema),
  postXAmzTargetOpsWorks20130218DetachElasticLoadBalancer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer',
      description:
        '<p>Detaches a specified Elastic Load Balancing instance from its layer.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DetachElasticLoadBalancerRequestSchema),
  postXAmzTargetOpsWorks20130218DisassociateElasticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp',
      description:
        '<p>Disassociates an Elastic IP address from its instance. The address remains registered with the stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateElasticIpRequestSchema),
  postXAmzTargetOpsWorks20130218GetHostnameSuggestion: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion',
      description:
        '<p>Gets a generated host name for the specified layer, based on the current host name theme.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(GetHostnameSuggestionRequestSchema)
    .output(GetHostnameSuggestionResultSchema),
  postXAmzTargetOpsWorks20130218GrantAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.GrantAccess',
      description:
        '<note> <p>This action can be used only with Windows stacks.</p> </note> <p>Grants RDP access to a Windows instance for a specified time period.</p>',
      successDescription: 'Success',
    })
    .input(GrantAccessRequestSchema)
    .output(GrantAccessResultSchema),
  postXAmzTargetOpsWorks20130218ListTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.ListTags',
      description: 'Returns a list of tags that are applied to the specified stack or layer.',
      successDescription: 'Success',
    })
    .input(ListTagsRequestSchema)
    .output(ListTagsResultSchema),
  postXAmzTargetOpsWorks20130218RebootInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RebootInstance',
      description:
        '<p>Reboots a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-starting.html">Starting, Stopping, and Rebooting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RebootInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218RegisterEcsCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster',
      description:
        '<p>Registers a specified Amazon ECS cluster with a stack. You can register only one cluster with a stack. A cluster can be registered with only one stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-ecscluster.html"> Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html"> Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterEcsClusterRequestSchema)
    .output(RegisterEcsClusterResultSchema),
  postXAmzTargetOpsWorks20130218RegisterElasticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp',
      description:
        '<p>Registers an Elastic IP address with a specified stack. An address can be registered with only one stack at a time. If the address is already registered, you must first deregister it by calling <a>DeregisterElasticIp</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterElasticIpRequestSchema)
    .output(RegisterElasticIpResultSchema),
  postXAmzTargetOpsWorks20130218RegisterInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RegisterInstance',
      description:
        '<p>Registers instances that were created outside of AWS OpsWorks Stacks with a specified stack.</p> <note> <p>We do not recommend using this action to register instances. The complete registration operation includes two tasks: installing the AWS OpsWorks Stacks agent on the instance, and registering the instance with the stack. <code>RegisterInstance</code> handles only the second step. You should instead use the AWS CLI <code>register</code> command, which performs the entire registration operation. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/registered-instances-register.html"> Registering an Instance with an AWS OpsWorks Stacks Stack</a>.</p> </note> <p>Registered instances have the same requirements as instances that are created by using the <a>CreateInstance</a> API. For example, registered instances must be running a supported Linux-based operating system, and they must have a supported instance type. For more information about requirements for instances that you want to register, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/registered-instances-register-registering-preparer.html"> Preparing the Instance</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterInstanceRequestSchema)
    .output(RegisterInstanceResultSchema),
  postXAmzTargetOpsWorks20130218RegisterRdsDbInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance',
      description:
        '<p>Registers an Amazon RDS instance with a stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterRdsDbInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218RegisterVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.RegisterVolume',
      description:
        '<p>Registers an Amazon EBS volume with a specified stack. A volume can be registered with only one stack at a time. If the volume is already registered, you must first deregister it by calling <a>DeregisterVolume</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(RegisterVolumeRequestSchema)
    .output(RegisterVolumeResultSchema),
  postXAmzTargetOpsWorks20130218SetLoadBasedAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.SetLoadBasedAutoScaling',
      description:
        '<p>Specify the load-based auto scaling configuration for a specified layer. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-autoscaling.html">Managing Load with Time-based and Load-based Instances</a>.</p> <note> <p>To use load-based auto scaling, you must create a set of load-based auto scaling instances. Load-based auto scaling operates only on the instances from that set, so you must ensure that you have created enough instances to handle the maximum anticipated load.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(SetLoadBasedAutoScalingRequestSchema),
  postXAmzTargetOpsWorks20130218SetPermission: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.SetPermission',
      description:
        '<p>Specifies a user\'s permissions. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingsecurity.html">Security and Permissions</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(SetPermissionRequestSchema),
  postXAmzTargetOpsWorks20130218SetTimeBasedAutoScaling: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling',
      description:
        '<p>Specify the time-based auto scaling configuration for a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-autoscaling.html">Managing Load with Time-based and Load-based Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(SetTimeBasedAutoScalingRequestSchema),
  postXAmzTargetOpsWorks20130218StartInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.StartInstance',
      description:
        '<p>Starts a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-starting.html">Starting, Stopping, and Rebooting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218StartStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.StartStack',
      description:
        '<p>Starts a stack\'s instances.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartStackRequestSchema),
  postXAmzTargetOpsWorks20130218StopInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.StopInstance',
      description:
        '<p>Stops a specified instance. When you stop a standard instance, the data disappears and must be reinstalled when you restart the instance. You can stop an Amazon EBS-backed instance without losing data. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-starting.html">Starting, Stopping, and Rebooting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(StopInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218StopStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.StopStack',
      description:
        '<p>Stops a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(StopStackRequestSchema),
  postXAmzTargetOpsWorks20130218TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.TagResource',
      description:
        'Apply cost-allocation tags to a specified stack or layer in AWS OpsWorks Stacks. For more information about how tagging works, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/tagging.html">Tags</a> in the AWS OpsWorks User Guide.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema),
  postXAmzTargetOpsWorks20130218UnassignInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UnassignInstance',
      description:
        '<p>Unassigns a registered instance from all layers that are using the instance. The instance remains in the stack as an unassigned instance, and can be assigned to another layer as needed. You cannot use this action with instances that were created with AWS OpsWorks Stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UnassignInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218UnassignVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UnassignVolume',
      description:
        '<p>Unassigns an assigned Amazon EBS volume. The volume remains registered with the stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UnassignVolumeRequestSchema),
  postXAmzTargetOpsWorks20130218UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UntagResource',
      description: 'Removes tags from a specified stack or layer.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateApp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateApp',
      description:
        '<p>Updates a specified app.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateAppRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateElasticIp: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp',
      description:
        '<p>Updates a registered Elastic IP address\'s name. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateElasticIpRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateInstance',
      description:
        '<p>Updates a specified instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateLayer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateLayer',
      description:
        '<p>Updates a specified layer.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateLayerRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateMyUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
      description:
        '<p>Updates a user\'s SSH public key.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateMyUserProfileRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateRdsDbInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance',
      description:
        '<p>Updates an Amazon RDS instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateRdsDbInstanceRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateStack: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateStack',
      description:
        '<p>Updates a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateStackRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateUserProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile',
      description:
        '<p>Updates a specified user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateUserProfileRequestSchema),
  postXAmzTargetOpsWorks20130218UpdateVolume: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorks_20130218.UpdateVolume',
      description:
        '<p>Updates an Amazon EBS volume\'s name or mount point. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateVolumeRequestSchema),
}
