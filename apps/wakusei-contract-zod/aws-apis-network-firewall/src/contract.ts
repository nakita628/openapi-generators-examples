import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateFirewallPolicyRequestSchema,
  AssociateFirewallPolicyResponseSchema,
  AssociateSubnetsRequestSchema,
  AssociateSubnetsResponseSchema,
  CreateFirewallPolicyRequestSchema,
  CreateFirewallPolicyResponseSchema,
  CreateFirewallRequestSchema,
  CreateFirewallResponseSchema,
  CreateRuleGroupRequestSchema,
  CreateRuleGroupResponseSchema,
  CreateTLSInspectionConfigurationRequestSchema,
  CreateTLSInspectionConfigurationResponseSchema,
  DeleteFirewallPolicyRequestSchema,
  DeleteFirewallPolicyResponseSchema,
  DeleteFirewallRequestSchema,
  DeleteFirewallResponseSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteRuleGroupRequestSchema,
  DeleteRuleGroupResponseSchema,
  DeleteTLSInspectionConfigurationRequestSchema,
  DeleteTLSInspectionConfigurationResponseSchema,
  DescribeFirewallPolicyRequestSchema,
  DescribeFirewallPolicyResponseSchema,
  DescribeFirewallRequestSchema,
  DescribeFirewallResponseSchema,
  DescribeLoggingConfigurationRequestSchema,
  DescribeLoggingConfigurationResponseSchema,
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
  DescribeRuleGroupMetadataRequestSchema,
  DescribeRuleGroupMetadataResponseSchema,
  DescribeRuleGroupRequestSchema,
  DescribeRuleGroupResponseSchema,
  DescribeTLSInspectionConfigurationRequestSchema,
  DescribeTLSInspectionConfigurationResponseSchema,
  DisassociateSubnetsRequestSchema,
  DisassociateSubnetsResponseSchema,
  ListFirewallPoliciesResponseSchema,
  ListFirewallsResponseSchema,
  ListRuleGroupsResponseSchema,
  ListTLSInspectionConfigurationsResponseSchema,
  ListTagsForResourceResponseSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
  ResourceArnSchema,
  ResourceManagedStatusSchema,
  ResourceManagedTypeSchema,
  RuleGroupTypeSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateFirewallDeleteProtectionRequestSchema,
  UpdateFirewallDeleteProtectionResponseSchema,
  UpdateFirewallDescriptionRequestSchema,
  UpdateFirewallDescriptionResponseSchema,
  UpdateFirewallEncryptionConfigurationRequestSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
  UpdateFirewallPolicyChangeProtectionRequestSchema,
  UpdateFirewallPolicyChangeProtectionResponseSchema,
  UpdateFirewallPolicyRequestSchema,
  UpdateFirewallPolicyResponseSchema,
  UpdateLoggingConfigurationRequestSchema,
  UpdateLoggingConfigurationResponseSchema,
  UpdateRuleGroupRequestSchema,
  UpdateRuleGroupResponseSchema,
  UpdateSubnetChangeProtectionRequestSchema,
  UpdateSubnetChangeProtectionResponseSchema,
  UpdateTLSInspectionConfigurationRequestSchema,
  UpdateTLSInspectionConfigurationResponseSchema,
  VpcIdsSchema,
} from './components'

export const contract = {
  postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
      description:
        '<p>Associates a <a>FirewallPolicy</a> to a <a>Firewall</a>. </p> <p>A firewall policy defines how to monitor and manage your VPC network traffic, using a collection of inspection rule groups and other settings. Each firewall requires one firewall policy association, and you can use the same firewall policy for multiple firewalls. </p>',
      successDescription: 'Success',
    })
    .input(AssociateFirewallPolicyRequestSchema)
    .output(AssociateFirewallPolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112AssociateSubnets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
      description:
        "<p>Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. </p> <p>This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint. </p>",
      successDescription: 'Success',
    })
    .input(AssociateSubnetsRequestSchema)
    .output(AssociateSubnetsResponseSchema),
  postXAmzTargetNetworkFirewall20201112CreateFirewall: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
      description:
        "<p>Creates an Network Firewall <a>Firewall</a> and accompanying <a>FirewallStatus</a> for a VPC. </p> <p>The firewall defines the configuration settings for an Network Firewall firewall. The settings that you can define at creation include the firewall policy, the subnets in your VPC to use for the firewall endpoints, and any tags that are attached to the firewall Amazon Web Services resource. </p> <p>After you create a firewall, you can provide additional settings, like the logging configuration. </p> <p>To update the settings for a firewall, you use the operations that apply to the settings themselves, for example <a>UpdateLoggingConfiguration</a>, <a>AssociateSubnets</a>, and <a>UpdateFirewallDeleteProtection</a>. </p> <p>To manage a firewall's tags, use the standard Amazon Web Services resource tagging operations, <a>ListTagsForResource</a>, <a>TagResource</a>, and <a>UntagResource</a>.</p> <p>To retrieve information about firewalls, use <a>ListFirewalls</a> and <a>DescribeFirewall</a>.</p>",
      successDescription: 'Success',
    })
    .input(CreateFirewallRequestSchema)
    .output(CreateFirewallResponseSchema),
  postXAmzTargetNetworkFirewall20201112CreateFirewallPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
      description:
        '<p>Creates the firewall policy for the firewall according to the specifications. </p> <p>An Network Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p>',
      successDescription: 'Success',
    })
    .input(CreateFirewallPolicyRequestSchema)
    .output(CreateFirewallPolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112CreateRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
      description:
        '<p>Creates the specified stateless or stateful rule group, which includes the rules for network traffic inspection, a capacity setting, and tags. </p> <p>You provide your rule group specification in your request using either <code>RuleGroup</code> or <code>Rules</code>.</p>',
      successDescription: 'Success',
    })
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema),
  postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
      description:
        '<p>Creates an Network Firewall TLS inspection configuration. A TLS inspection configuration contains the Certificate Manager certificate references that Network Firewall uses to decrypt and re-encrypt inbound traffic.</p> <p>After you create a TLS inspection configuration, you associate it with a firewall policy.</p> <p>To update the settings for a TLS inspection configuration, use <a>UpdateTLSInspectionConfiguration</a>.</p> <p>To manage a TLS inspection configuration\'s tags, use the standard Amazon Web Services resource tagging operations, <a>ListTagsForResource</a>, <a>TagResource</a>, and <a>UntagResource</a>.</p> <p>To retrieve information about TLS inspection configurations, use <a>ListTLSInspectionConfigurations</a> and <a>DescribeTLSInspectionConfiguration</a>.</p> <p> For more information about TLS inspection configurations, see <a href="https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection.html">Decrypting SSL/TLS traffic with TLS inspection configurations</a> in the <i>Network Firewall Developer Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(CreateTLSInspectionConfigurationRequestSchema)
    .output(CreateTLSInspectionConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112DeleteFirewall: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
      description:
        "<p>Deletes the specified <a>Firewall</a> and its <a>FirewallStatus</a>. This operation requires the firewall's <code>DeleteProtection</code> flag to be <code>FALSE</code>. You can't revert this operation. </p> <p>You can check whether a firewall is in use by reviewing the route tables for the Availability Zones where you have firewall subnet mappings. Retrieve the subnet mappings by calling <a>DescribeFirewall</a>. You define and update the route tables through Amazon VPC. As needed, update the route tables for the zones to remove the firewall endpoints. When the route tables no longer use the firewall endpoints, you can remove the firewall safely.</p> <p>To delete a firewall, remove the delete protection if you need to using <a>UpdateFirewallDeleteProtection</a>, then delete the firewall by calling <a>DeleteFirewall</a>. </p>",
      successDescription: 'Success',
    })
    .input(DeleteFirewallRequestSchema)
    .output(DeleteFirewallResponseSchema),
  postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
      description: 'Deletes the specified <a>FirewallPolicy</a>. ',
      successDescription: 'Success',
    })
    .input(DeleteFirewallPolicyRequestSchema)
    .output(DeleteFirewallPolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112DeleteResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
      description:
        'Deletes a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
      successDescription: 'Success',
    })
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112DeleteRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
      description: 'Deletes the specified <a>RuleGroup</a>. ',
      successDescription: 'Success',
    })
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema),
  postXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
      description: 'Deletes the specified <a>TLSInspectionConfiguration</a>.',
      successDescription: 'Success',
    })
    .input(DeleteTLSInspectionConfigurationRequestSchema)
    .output(DeleteTLSInspectionConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeFirewall: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
      description: 'Returns the data objects for the specified firewall. ',
      successDescription: 'Success',
    })
    .input(DescribeFirewallRequestSchema)
    .output(DescribeFirewallResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
      description: 'Returns the data objects for the specified firewall policy. ',
      successDescription: 'Success',
    })
    .input(DescribeFirewallPolicyRequestSchema)
    .output(DescribeFirewallPolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
      description: 'Returns the logging configuration for the specified firewall. ',
      successDescription: 'Success',
    })
    .input(DescribeLoggingConfigurationRequestSchema)
    .output(DescribeLoggingConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
      description:
        'Retrieves a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
      successDescription: 'Success',
    })
    .input(DescribeResourcePolicyRequestSchema)
    .output(DescribeResourcePolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
      description: 'Returns the data objects for the specified rule group. ',
      successDescription: 'Success',
    })
    .input(DescribeRuleGroupRequestSchema)
    .output(DescribeRuleGroupResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
      description:
        'High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
      successDescription: 'Success',
    })
    .input(DescribeRuleGroupMetadataRequestSchema)
    .output(DescribeRuleGroupMetadataResponseSchema),
  postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
      description: 'Returns the data objects for the specified TLS inspection configuration.',
      successDescription: 'Success',
    })
    .input(DescribeTLSInspectionConfigurationRequestSchema)
    .output(DescribeTLSInspectionConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112DisassociateSubnets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
      description:
        'Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. ',
      successDescription: 'Success',
    })
    .input(DisassociateSubnetsRequestSchema)
    .output(DisassociateSubnetsResponseSchema),
  postXAmzTargetNetworkFirewall20201112ListFirewallPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
      description:
        'Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallPoliciesResponseSchema),
  postXAmzTargetNetworkFirewall20201112ListFirewalls: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
      description:
        '<p>Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs.</p> <p>Depending on your setting for max results and the number of firewalls, a single call might not return the full list. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        VpcIds: z
          .intersection(
            VpcIdsSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFirewallsResponseSchema),
  postXAmzTargetNetworkFirewall20201112ListRuleGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
      description:
        'Retrieves the metadata for the rule groups that you have defined. Depending on your setting for max results and the number of rule groups, a single call might not return the full list. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Scope: z
          .intersection(
            ResourceManagedStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The scope of the request. The default setting of <code>ACCOUNT</code> or a setting of <code>NULL</code> returns all of the rule groups in your account. A setting of <code>MANAGED</code> returns all available managed rule groups.',
              }),
          )
          .exactOptional(),
        ManagedType: z
          .intersection(
            ResourceManagedTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates the general category of the Amazon Web Services managed rule group.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            RuleGroupTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether the rule group is stateless or stateful. If the rule group is stateless, it contains stateless rules. If it is stateful, it contains stateful rules.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListRuleGroupsResponseSchema),
  postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
      description:
        'Retrieves the metadata for the TLS inspection configurations that you have defined. Depending on your setting for max results and the number of TLS inspection configurations, a single call might not return the full list.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListTLSInspectionConfigurationsResponseSchema),
  postXAmzTargetNetworkFirewall20201112ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
      description:
        '<p>Retrieves the tags associated with the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ResourceArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetNetworkFirewall20201112PutResourcePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
      description:
        '<p>Creates or updates an IAM policy for your rule group or firewall policy. Use this to share rule groups and firewall policies between accounts. This operation works in conjunction with the Amazon Web Services Resource Access Manager (RAM) service to manage resource sharing for Network Firewall. </p> <p>Use this operation to create or update a resource policy for your rule group or firewall policy. In the policy, you specify the accounts that you want to share the resource with and the operations that you want the accounts to be able to perform. </p> <p>When you add an account in the resource policy, you then run the following Resource Access Manager (RAM) operations to access and accept the shared rule group or firewall policy. </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_GetResourceShareInvitations.html">GetResourceShareInvitations</a> - Returns the Amazon Resource Names (ARNs) of the resource share invitations. </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_AcceptResourceShareInvitation.html">AcceptResourceShareInvitation</a> - Accepts the share invitation for a specified resource share. </p> </li> </ul> <p>For additional information about resource sharing using RAM, see <a href="https://docs.aws.amazon.com/ram/latest/userguide/what-is.html">Resource Access Manager User Guide</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.TagResource',
      description:
        '<p>Adds the specified tags to the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetNetworkFirewall20201112UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
      description:
        '<p>Removes the tags with the specified keys from the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can manage tags for the Amazon Web Services resources that you manage through Network Firewall: firewalls, firewall policies, and rule groups. </p>',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
      description:
        "Modifies the flag, <code>DeleteProtection</code>, which indicates whether it is possible to delete the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected against deletion. This setting helps protect against accidentally deleting a firewall that's in use. ",
      successDescription: 'Success',
    })
    .input(UpdateFirewallDeleteProtectionRequestSchema)
    .output(UpdateFirewallDeleteProtectionResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDescription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
      description:
        "Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. ",
      successDescription: 'Success',
    })
    .input(UpdateFirewallDescriptionRequestSchema)
    .output(UpdateFirewallDescriptionResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
      description:
        'A complex type that contains settings for encryption of your firewall resources.',
      successDescription: 'Success',
    })
    .input(UpdateFirewallEncryptionConfigurationRequestSchema)
    .output(UpdateFirewallEncryptionConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
      description: 'Updates the properties of the specified firewall policy.',
      successDescription: 'Success',
    })
    .input(UpdateFirewallPolicyRequestSchema)
    .output(UpdateFirewallPolicyResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
      description:
        "Modifies the flag, <code>ChangeProtection</code>, which indicates whether it is possible to change the firewall. If the flag is set to <code>TRUE</code>, the firewall is protected from changes. This setting helps protect against accidentally changing a firewall that's in use.",
      successDescription: 'Success',
    })
    .input(UpdateFirewallPolicyChangeProtectionRequestSchema)
    .output(UpdateFirewallPolicyChangeProtectionResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
      description:
        "<p>Sets the logging configuration for the specified firewall. </p> <p>To change the logging configuration, retrieve the <a>LoggingConfiguration</a> by calling <a>DescribeLoggingConfiguration</a>, then change it and provide the modified object to this update call. You must change the logging configuration one <a>LogDestinationConfig</a> at a time inside the retrieved <a>LoggingConfiguration</a> object. </p> <p>You can perform only one of the following actions in any call to <code>UpdateLoggingConfiguration</code>: </p> <ul> <li> <p>Create a new log destination object by adding a single <code>LogDestinationConfig</code> array element to <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Delete a log destination object by removing a single <code>LogDestinationConfig</code> array element from <code>LogDestinationConfigs</code>.</p> </li> <li> <p>Change the <code>LogDestination</code> setting in a single <code>LogDestinationConfig</code> array element.</p> </li> </ul> <p>You can't change the <code>LogDestinationType</code> or <code>LogType</code> in a <code>LogDestinationConfig</code>. To change these settings, delete the existing <code>LogDestinationConfig</code> object and create a new one, using two separate calls to this update operation.</p>",
      successDescription: 'Success',
    })
    .input(UpdateLoggingConfigurationRequestSchema)
    .output(UpdateLoggingConfigurationResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
      description:
        '<p>Updates the rule settings for the specified rule group. You use a rule group by reference in one or more firewall policies. When you modify a rule group, you modify all firewall policies that use the rule group. </p> <p>To update a rule group, first call <a>DescribeRuleGroup</a> to retrieve the current <a>RuleGroup</a> object, update the object as needed, and then provide the updated object to this call. </p>',
      successDescription: 'Success',
    })
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
      description: '<p/>',
      successDescription: 'Success',
    })
    .input(UpdateSubnetChangeProtectionRequestSchema)
    .output(UpdateSubnetChangeProtectionResponseSchema),
  postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
      description:
        '<p>Updates the TLS inspection configuration settings for the specified TLS inspection configuration. You use a TLS inspection configuration by reference in one or more firewall policies. When you modify a TLS inspection configuration, you modify all firewall policies that use the TLS inspection configuration. </p> <p>To update a TLS inspection configuration, first call <a>DescribeTLSInspectionConfiguration</a> to retrieve the current <a>TLSInspectionConfiguration</a> object, update the object as needed, and then provide the updated object to this call. </p>',
      successDescription: 'Success',
    })
    .input(UpdateTLSInspectionConfigurationRequestSchema)
    .output(UpdateTLSInspectionConfigurationResponseSchema),
}
