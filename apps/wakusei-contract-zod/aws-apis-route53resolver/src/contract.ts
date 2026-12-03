import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActionSchema,
  ArnSchema,
  AssociateFirewallRuleGroupRequestSchema,
  AssociateFirewallRuleGroupResponseSchema,
  AssociateResolverEndpointIpAddressRequestSchema,
  AssociateResolverEndpointIpAddressResponseSchema,
  AssociateResolverQueryLogConfigRequestSchema,
  AssociateResolverQueryLogConfigResponseSchema,
  AssociateResolverRuleRequestSchema,
  AssociateResolverRuleResponseSchema,
  CreateFirewallDomainListRequestSchema,
  CreateFirewallDomainListResponseSchema,
  CreateFirewallRuleGroupRequestSchema,
  CreateFirewallRuleGroupResponseSchema,
  CreateFirewallRuleRequestSchema,
  CreateFirewallRuleResponseSchema,
  CreateResolverEndpointRequestSchema,
  CreateResolverEndpointResponseSchema,
  CreateResolverQueryLogConfigRequestSchema,
  CreateResolverQueryLogConfigResponseSchema,
  CreateResolverRuleRequestSchema,
  CreateResolverRuleResponseSchema,
  DeleteFirewallDomainListRequestSchema,
  DeleteFirewallDomainListResponseSchema,
  DeleteFirewallRuleGroupRequestSchema,
  DeleteFirewallRuleGroupResponseSchema,
  DeleteFirewallRuleRequestSchema,
  DeleteFirewallRuleResponseSchema,
  DeleteResolverEndpointRequestSchema,
  DeleteResolverEndpointResponseSchema,
  DeleteResolverQueryLogConfigRequestSchema,
  DeleteResolverQueryLogConfigResponseSchema,
  DeleteResolverRuleRequestSchema,
  DeleteResolverRuleResponseSchema,
  DisassociateFirewallRuleGroupRequestSchema,
  DisassociateFirewallRuleGroupResponseSchema,
  DisassociateResolverEndpointIpAddressRequestSchema,
  DisassociateResolverEndpointIpAddressResponseSchema,
  DisassociateResolverQueryLogConfigRequestSchema,
  DisassociateResolverQueryLogConfigResponseSchema,
  DisassociateResolverRuleRequestSchema,
  DisassociateResolverRuleResponseSchema,
  FiltersSchema,
  FirewallRuleGroupAssociationStatusSchema,
  GetFirewallConfigRequestSchema,
  GetFirewallConfigResponseSchema,
  GetFirewallDomainListRequestSchema,
  GetFirewallDomainListResponseSchema,
  GetFirewallRuleGroupAssociationRequestSchema,
  GetFirewallRuleGroupAssociationResponseSchema,
  GetFirewallRuleGroupPolicyRequestSchema,
  GetFirewallRuleGroupPolicyResponseSchema,
  GetFirewallRuleGroupRequestSchema,
  GetFirewallRuleGroupResponseSchema,
  GetResolverConfigRequestSchema,
  GetResolverConfigResponseSchema,
  GetResolverDnssecConfigRequestSchema,
  GetResolverDnssecConfigResponseSchema,
  GetResolverEndpointRequestSchema,
  GetResolverEndpointResponseSchema,
  GetResolverQueryLogConfigAssociationRequestSchema,
  GetResolverQueryLogConfigAssociationResponseSchema,
  GetResolverQueryLogConfigPolicyRequestSchema,
  GetResolverQueryLogConfigPolicyResponseSchema,
  GetResolverQueryLogConfigRequestSchema,
  GetResolverQueryLogConfigResponseSchema,
  GetResolverRuleAssociationRequestSchema,
  GetResolverRuleAssociationResponseSchema,
  GetResolverRulePolicyRequestSchema,
  GetResolverRulePolicyResponseSchema,
  GetResolverRuleRequestSchema,
  GetResolverRuleResponseSchema,
  ImportFirewallDomainsRequestSchema,
  ImportFirewallDomainsResponseSchema,
  ListFirewallConfigsResponseSchema,
  ListFirewallDomainListsResponseSchema,
  ListFirewallDomainsResponseSchema,
  ListFirewallRuleGroupAssociationsResponseSchema,
  ListFirewallRuleGroupsResponseSchema,
  ListFirewallRulesResponseSchema,
  ListResolverConfigsResponseSchema,
  ListResolverDnssecConfigsResponseSchema,
  ListResolverEndpointIpAddressesResponseSchema,
  ListResolverEndpointsResponseSchema,
  ListResolverQueryLogConfigAssociationsResponseSchema,
  ListResolverQueryLogConfigsResponseSchema,
  ListResolverRuleAssociationsResponseSchema,
  ListResolverRulesResponseSchema,
  ListTagsForResourceResponseSchema,
  PrioritySchema,
  PutFirewallRuleGroupPolicyRequestSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
  PutResolverQueryLogConfigPolicyRequestSchema,
  PutResolverQueryLogConfigPolicyResponseSchema,
  PutResolverRulePolicyRequestSchema,
  PutResolverRulePolicyResponseSchema,
  ResourceIdSchema,
  SortByKeySchema,
  SortOrderSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateFirewallConfigRequestSchema,
  UpdateFirewallConfigResponseSchema,
  UpdateFirewallDomainsRequestSchema,
  UpdateFirewallDomainsResponseSchema,
  UpdateFirewallRuleGroupAssociationRequestSchema,
  UpdateFirewallRuleGroupAssociationResponseSchema,
  UpdateFirewallRuleRequestSchema,
  UpdateFirewallRuleResponseSchema,
  UpdateResolverConfigRequestSchema,
  UpdateResolverConfigResponseSchema,
  UpdateResolverDnssecConfigRequestSchema,
  UpdateResolverDnssecConfigResponseSchema,
  UpdateResolverEndpointRequestSchema,
  UpdateResolverEndpointResponseSchema,
  UpdateResolverRuleRequestSchema,
  UpdateResolverRuleResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetRoute53ResolverAssociateFirewallRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
      description:
        'Associates a <a>FirewallRuleGroup</a> with a VPC, to provide DNS filtering for the VPC. ',
      successDescription: 'Success',
    })
    .input(AssociateFirewallRuleGroupRequestSchema)
    .output(AssociateFirewallRuleGroupResponseSchema),
  postXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
      description:
        '<p>Adds IP addresses to an inbound or an outbound Resolver endpoint. If you want to add more than one IP address, submit one <code>AssociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To remove an IP address from an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverEndpointIpAddress.html">DisassociateResolverEndpointIpAddress</a>. </p>',
      successDescription: 'Success',
    })
    .input(AssociateResolverEndpointIpAddressRequestSchema)
    .output(AssociateResolverEndpointIpAddressResponseSchema),
  postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
      description:
        '<p>Associates an Amazon VPC with a specified query logging configuration. Route 53 Resolver logs DNS queries that originate in all of the Amazon VPCs that are associated with a specified query logging configuration. To associate more than one VPC with a configuration, submit one <code>AssociateResolverQueryLogConfig</code> request for each VPC.</p> <note> <p>The VPCs that you associate with a query logging configuration must be in the same Region as the configuration.</p> </note> <p>To remove a VPC from a query logging configuration, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>. </p>',
      successDescription: 'Success',
    })
    .input(AssociateResolverQueryLogConfigRequestSchema)
    .output(AssociateResolverQueryLogConfigResponseSchema),
  postXAmzTargetRoute53ResolverAssociateResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.AssociateResolverRule',
      description:
        'Associates a Resolver rule with a VPC. When you associate a rule with a VPC, Resolver forwards all DNS queries for the domain name that is specified in the rule and that originate in the VPC. The queries are forwarded to the IP addresses for the DNS resolvers that are specified in the rule. For more information about rules, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_CreateResolverRule.html">CreateResolverRule</a>. ',
      successDescription: 'Success',
    })
    .input(AssociateResolverRuleRequestSchema)
    .output(AssociateResolverRuleResponseSchema),
  postXAmzTargetRoute53ResolverCreateFirewallDomainList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
      description:
        'Creates an empty firewall domain list for use in DNS Firewall rules. You can populate the domains for the new list with a file, using <a>ImportFirewallDomains</a>, or with domain strings, using <a>UpdateFirewallDomains</a>. ',
      successDescription: 'Success',
    })
    .input(CreateFirewallDomainListRequestSchema)
    .output(CreateFirewallDomainListResponseSchema),
  postXAmzTargetRoute53ResolverCreateFirewallRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateFirewallRule',
      description:
        'Creates a single DNS Firewall rule in the specified rule group, using the specified domain list.',
      successDescription: 'Success',
    })
    .input(CreateFirewallRuleRequestSchema)
    .output(CreateFirewallRuleResponseSchema),
  postXAmzTargetRoute53ResolverCreateFirewallRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
      description:
        'Creates an empty DNS Firewall rule group for filtering DNS network traffic in a VPC. You can add rules to the new rule group by calling <a>CreateFirewallRule</a>. ',
      successDescription: 'Success',
    })
    .input(CreateFirewallRuleGroupRequestSchema)
    .output(CreateFirewallRuleGroupResponseSchema),
  postXAmzTargetRoute53ResolverCreateResolverEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
      description:
        '<p>Creates a Resolver endpoint. There are two types of Resolver endpoints, inbound and outbound:</p> <ul> <li> <p>An <i>inbound Resolver endpoint</i> forwards DNS queries to the DNS service for a VPC from your network.</p> </li> <li> <p>An <i>outbound Resolver endpoint</i> forwards DNS queries from the DNS service for a VPC to your network.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(CreateResolverEndpointRequestSchema)
    .output(CreateResolverEndpointResponseSchema),
  postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
      description:
        '<p>Creates a Resolver query logging configuration, which defines where you want Resolver to save DNS query logs that originate in your VPCs. Resolver can log queries only for VPCs that are in the same Region as the query logging configuration.</p> <p>To specify which VPCs you want to log queries for, you use <code>AssociateResolverQueryLogConfig</code>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverQueryLogConfig.html">AssociateResolverQueryLogConfig</a>. </p> <p>You can optionally use Resource Access Manager (RAM) to share a query logging configuration with other Amazon Web Services accounts. The other accounts can then associate VPCs with the configuration. The query logs that Resolver creates for a configuration include all DNS queries that originate in all VPCs that are associated with the configuration.</p>',
      successDescription: 'Success',
    })
    .input(CreateResolverQueryLogConfigRequestSchema)
    .output(CreateResolverQueryLogConfigResponseSchema),
  postXAmzTargetRoute53ResolverCreateResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.CreateResolverRule',
      description:
        'For DNS queries that originate in your VPCs, specifies which Resolver endpoint the queries pass through, one domain name that you want to forward to your network, and the IP addresses of the DNS resolvers in your network.',
      successDescription: 'Success',
    })
    .input(CreateResolverRuleRequestSchema)
    .output(CreateResolverRuleResponseSchema),
  postXAmzTargetRoute53ResolverDeleteFirewallDomainList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
      description: 'Deletes the specified domain list. ',
      successDescription: 'Success',
    })
    .input(DeleteFirewallDomainListRequestSchema)
    .output(DeleteFirewallDomainListResponseSchema),
  postXAmzTargetRoute53ResolverDeleteFirewallRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
      description: 'Deletes the specified firewall rule.',
      successDescription: 'Success',
    })
    .input(DeleteFirewallRuleRequestSchema)
    .output(DeleteFirewallRuleResponseSchema),
  postXAmzTargetRoute53ResolverDeleteFirewallRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
      description: 'Deletes the specified firewall rule group. ',
      successDescription: 'Success',
    })
    .input(DeleteFirewallRuleGroupRequestSchema)
    .output(DeleteFirewallRuleGroupResponseSchema),
  postXAmzTargetRoute53ResolverDeleteResolverEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
      description:
        "<p>Deletes a Resolver endpoint. The effect of deleting a Resolver endpoint depends on whether it's an inbound or an outbound Resolver endpoint:</p> <ul> <li> <p> <b>Inbound</b>: DNS queries from your network are no longer routed to the DNS service for the specified VPC.</p> </li> <li> <p> <b>Outbound</b>: DNS queries from a VPC are no longer routed to your network.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(DeleteResolverEndpointRequestSchema)
    .output(DeleteResolverEndpointResponseSchema),
  postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
      description:
        '<p>Deletes a query logging configuration. When you delete a configuration, Resolver stops logging DNS queries for all of the Amazon VPCs that are associated with the configuration. This also applies if the query logging configuration is shared with other Amazon Web Services accounts, and the other accounts have associated VPCs with the shared configuration.</p> <p>Before you can delete a query logging configuration, you must first disassociate all VPCs from the configuration. See <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverQueryLogConfig.html">DisassociateResolverQueryLogConfig</a>.</p> <p>If you used Resource Access Manager (RAM) to share a query logging configuration with other accounts, you must stop sharing the configuration before you can delete a configuration. The accounts that you shared the configuration with can first disassociate VPCs that they associated with the configuration, but that\'s not necessary. If you stop sharing the configuration, those VPCs are automatically disassociated from the configuration.</p>',
      successDescription: 'Success',
    })
    .input(DeleteResolverQueryLogConfigRequestSchema)
    .output(DeleteResolverQueryLogConfigResponseSchema),
  postXAmzTargetRoute53ResolverDeleteResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DeleteResolverRule',
      description:
        'Deletes a Resolver rule. Before you can delete a Resolver rule, you must disassociate it from all the VPCs that you associated the Resolver rule with. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_DisassociateResolverRule.html">DisassociateResolverRule</a>.',
      successDescription: 'Success',
    })
    .input(DeleteResolverRuleRequestSchema)
    .output(DeleteResolverRuleResponseSchema),
  postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
      description:
        'Disassociates a <a>FirewallRuleGroup</a> from a VPC, to remove DNS filtering from the VPC. ',
      successDescription: 'Success',
    })
    .input(DisassociateFirewallRuleGroupRequestSchema)
    .output(DisassociateFirewallRuleGroupResponseSchema),
  postXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
      description:
        '<p>Removes IP addresses from an inbound or an outbound Resolver endpoint. If you want to remove more than one IP address, submit one <code>DisassociateResolverEndpointIpAddress</code> request for each IP address.</p> <p>To add an IP address to an endpoint, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverEndpointIpAddress.html">AssociateResolverEndpointIpAddress</a>. </p>',
      successDescription: 'Success',
    })
    .input(DisassociateResolverEndpointIpAddressRequestSchema)
    .output(DisassociateResolverEndpointIpAddressResponseSchema),
  postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
      description:
        '<p>Disassociates a VPC from a query logging configuration.</p> <note> <p>Before you can delete a query logging configuration, you must first disassociate all VPCs from the configuration. If you used Resource Access Manager (RAM) to share a query logging configuration with other accounts, VPCs can be disassociated from the configuration in the following ways:</p> <ul> <li> <p>The accounts that you shared the configuration with can disassociate VPCs from the configuration.</p> </li> <li> <p>You can stop sharing the configuration.</p> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DisassociateResolverQueryLogConfigRequestSchema)
    .output(DisassociateResolverQueryLogConfigResponseSchema),
  postXAmzTargetRoute53ResolverDisassociateResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
      description:
        '<p>Removes the association between a specified Resolver rule and a specified VPC.</p> <important> <p>If you disassociate a Resolver rule from a VPC, Resolver stops forwarding DNS queries for the domain name that you specified in the Resolver rule. </p> </important>',
      successDescription: 'Success',
    })
    .input(DisassociateResolverRuleRequestSchema)
    .output(DisassociateResolverRuleResponseSchema),
  postXAmzTargetRoute53ResolverGetFirewallConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
      description:
        'Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
      successDescription: 'Success',
    })
    .input(GetFirewallConfigRequestSchema)
    .output(GetFirewallConfigResponseSchema),
  postXAmzTargetRoute53ResolverGetFirewallDomainList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
      description: 'Retrieves the specified firewall domain list.',
      successDescription: 'Success',
    })
    .input(GetFirewallDomainListRequestSchema)
    .output(GetFirewallDomainListResponseSchema),
  postXAmzTargetRoute53ResolverGetFirewallRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
      description: 'Retrieves the specified firewall rule group. ',
      successDescription: 'Success',
    })
    .input(GetFirewallRuleGroupRequestSchema)
    .output(GetFirewallRuleGroupResponseSchema),
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
      description:
        'Retrieves a firewall rule group association, which enables DNS filtering for a VPC with one rule group. A VPC can have more than one firewall rule group association, and a rule group can be associated with more than one VPC.',
      successDescription: 'Success',
    })
    .input(GetFirewallRuleGroupAssociationRequestSchema)
    .output(GetFirewallRuleGroupAssociationResponseSchema),
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
      description:
        'Returns the Identity and Access Management (Amazon Web Services IAM) policy for sharing the specified rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
      successDescription: 'Success',
    })
    .input(GetFirewallRuleGroupPolicyRequestSchema)
    .output(GetFirewallRuleGroupPolicyResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
      description:
        'Retrieves the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
      successDescription: 'Success',
    })
    .input(GetResolverConfigRequestSchema)
    .output(GetResolverConfigResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverDnssecConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
      description: 'Gets DNSSEC validation information for a specified resource.',
      successDescription: 'Success',
    })
    .input(GetResolverDnssecConfigRequestSchema)
    .output(GetResolverDnssecConfigResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
      description:
        "Gets information about a specified Resolver endpoint, such as whether it's an inbound or an outbound Resolver endpoint, and the current status of the endpoint.",
      successDescription: 'Success',
    })
    .input(GetResolverEndpointRequestSchema)
    .output(GetResolverEndpointResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
      description:
        'Gets information about a specified Resolver query logging configuration, such as the number of VPCs that the configuration is logging queries for and the location that logs are sent to. ',
      successDescription: 'Success',
    })
    .input(GetResolverQueryLogConfigRequestSchema)
    .output(GetResolverQueryLogConfigResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
      description:
        'Gets information about a specified association between a Resolver query logging configuration and an Amazon VPC. When you associate a VPC with a query logging configuration, Resolver logs DNS queries that originate in that VPC.',
      successDescription: 'Success',
    })
    .input(GetResolverQueryLogConfigAssociationRequestSchema)
    .output(GetResolverQueryLogConfigAssociationResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
      description:
        'Gets information about a query logging policy. A query logging policy specifies the Resolver query logging operations and resources that you want to allow another Amazon Web Services account to be able to use.',
      successDescription: 'Success',
    })
    .input(GetResolverQueryLogConfigPolicyRequestSchema)
    .output(GetResolverQueryLogConfigPolicyResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverRule',
      description:
        'Gets information about a specified Resolver rule, such as the domain name that the rule forwards DNS queries for and the ID of the outbound Resolver endpoint that the rule is associated with.',
      successDescription: 'Success',
    })
    .input(GetResolverRuleRequestSchema)
    .output(GetResolverRuleResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverRuleAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
      description:
        'Gets information about an association between a specified Resolver rule and a VPC. You associate a Resolver rule and a VPC using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_route53resolver_AssociateResolverRule.html">AssociateResolverRule</a>. ',
      successDescription: 'Success',
    })
    .input(GetResolverRuleAssociationRequestSchema)
    .output(GetResolverRuleAssociationResponseSchema),
  postXAmzTargetRoute53ResolverGetResolverRulePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
      description:
        'Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. ',
      successDescription: 'Success',
    })
    .input(GetResolverRulePolicyRequestSchema)
    .output(GetResolverRulePolicyResponseSchema),
  postXAmzTargetRoute53ResolverImportFirewallDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
      description:
        '<p>Imports domain names from a file into a domain list, for use in a DNS firewall rule group. </p> <p>Each domain specification in your domain list must satisfy the following requirements: </p> <ul> <li> <p>It can optionally start with <code>*</code> (asterisk).</p> </li> <li> <p>With the exception of the optional starting asterisk, it must only contain the following characters: <code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>-</code> (hyphen).</p> </li> <li> <p>It must be from 1-255 characters in length. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(ImportFirewallDomainsRequestSchema)
    .output(ImportFirewallDomainsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
      description:
        '<p>Retrieves the firewall configurations that you have defined. DNS Firewall uses the configurations to manage firewall behavior for your VPCs. </p> <p>A single call might return only a partial list of the configurations. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallConfigsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallDomainLists: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
      description:
        '<p>Retrieves the firewall domain lists that you have defined. For each firewall domain list, you can retrieve the domains that are defined for a list by calling <a>ListFirewallDomains</a>. </p> <p>A single call to this list operation might return only a partial list of the domain lists. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallDomainListsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
      description:
        '<p>Retrieves the domains that you have defined for the specified firewall domain list. </p> <p>A single call might return only a partial list of the domains. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FirewallDomainListId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the domain list whose domains you want to retrieve. ',
            }),
        ),
      }),
    )
    .output(ListFirewallDomainsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallRuleGroupAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
      description:
        '<p>Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. </p> <p>A single call might return only a partial list of the associations. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FirewallRuleGroupId: z
          .intersection(
            ResourceIdSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier of the firewall rule group that you want to retrieve the associations for. Leave this blank to retrieve associations for any rule group. ',
              }),
          )
          .exactOptional(),
        VpcId: z
          .intersection(
            ResourceIdSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifier of the VPC that you want to retrieve the associations for. Leave this blank to retrieve associations for any VPC. ',
              }),
          )
          .exactOptional(),
        Priority: z
          .intersection(
            PrioritySchema,
            z
              .any()
              .meta({
                description:
                  'The setting that determines the processing order of the rule group among the rule groups that are associated with a single VPC. DNS Firewall filters VPC traffic starting from the rule group with the lowest numeric priority setting. ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            FirewallRuleGroupAssociationStatusSchema,
            z
              .any()
              .meta({
                description:
                  "The association <code>Status</code> setting that you want DNS Firewall to filter on for the list. If you don't specify this, then DNS Firewall returns all associations, regardless of status.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFirewallRuleGroupAssociationsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallRuleGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
      description:
        '<p>Retrieves the minimal high-level information for the rule groups that you have defined. </p> <p>A single call might return only a partial list of the rule groups. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallRuleGroupsResponseSchema),
  postXAmzTargetRoute53ResolverListFirewallRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListFirewallRules',
      description:
        '<p>Retrieves the firewall rules that you have defined for the specified firewall rule group. DNS Firewall uses the rules in a rule group to filter DNS network traffic for a VPC. </p> <p>A single call might return only a partial list of the rules. For information, see <code>MaxResults</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FirewallRuleGroupId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The unique identifier of the firewall rule group that you want to retrieve the rules for. ',
            }),
        ),
        Priority: z
          .intersection(
            PrioritySchema,
            z
              .any()
              .meta({
                description:
                  '<p>Optional additional filter for the rules to retrieve.</p> <p>The setting that determines the processing order of the rules in a rule group. DNS Firewall processes the rules in a rule group by order of priority, starting from the lowest setting.</p>',
              }),
          )
          .exactOptional(),
        Action: z
          .intersection(
            ActionSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Optional additional filter for the rules to retrieve.</p> <p>The action that DNS Firewall should take on a DNS query when it matches one of the domains in the rule's domain list:</p> <ul> <li> <p> <code>ALLOW</code> - Permit the request to go through.</p> </li> <li> <p> <code>ALERT</code> - Permit the request to go through but send an alert to the logs.</p> </li> <li> <p> <code>BLOCK</code> - Disallow the request. If this is specified, additional handling details are provided in the rule's <code>BlockResponse</code> setting. </p> </li> </ul>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFirewallRulesResponseSchema),
  postXAmzTargetRoute53ResolverListResolverConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
      description:
        'Retrieves the Resolver configurations that you have defined. Route 53 Resolver uses the configurations to manage DNS resolution behavior for your VPCs.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListResolverConfigsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverDnssecConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
      description:
        'Lists the configurations for DNSSEC validation that are associated with the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({ description: 'An optional specification to return a subset of objects.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverDnssecConfigsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverEndpointIpAddresses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
      description: 'Gets the IP addresses for a specified Resolver endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResolverEndpointId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the Resolver endpoint that you want to get IP addresses for.',
            }),
        ),
      }),
    )
    .output(ListResolverEndpointIpAddressesResponseSchema),
  postXAmzTargetRoute53ResolverListResolverEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
      description:
        'Lists all the Resolver endpoints that were created using the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of Resolver endpoints, such as all inbound Resolver endpoints.</p> <note> <p>If you submit a second or subsequent <code>ListResolverEndpoints</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverEndpointsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
      description:
        'Lists information about associations between Amazon VPCs and query logging configurations.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of query logging associations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortByKeySchema,
            z
              .any()
              .meta({
                description:
                  "<p>The element that you want Resolver to sort query logging associations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>CreationTime</code>: The ID of the query logging association.</p> </li> <li> <p> <code>Error</code>: If the value of <code>Status</code> is <code>FAILED</code>, the value of <code>Error</code> indicates the cause: </p> <ul> <li> <p> <code>DESTINATION_NOT_FOUND</code>: The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p> <code>ACCESS_DENIED</code>: Permissions don't allow sending logs to the destination.</p> </li> </ul> <p>If <code>Status</code> is a value other than <code>FAILED</code>, <code>ERROR</code> is null.</p> </li> <li> <p> <code>Id</code>: The ID of the query logging association</p> </li> <li> <p> <code>ResolverQueryLogConfigId</code>: The ID of the query logging configuration</p> </li> <li> <p> <code>ResourceId</code>: The ID of the VPC that is associated with the query logging configuration</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating an association between an Amazon VPC and a query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The association between an Amazon VPC and a query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging association.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging association. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging associations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverQueryLogConfigAssociationsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverQueryLogConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
      description:
        'Lists information about the specified query logging configurations. Each configuration defines where you want Resolver to save DNS query logs and specifies the VPCs that you want to log queries for.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of query logging configurations.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortByKeySchema,
            z
              .any()
              .meta({
                description:
                  "<p>The element that you want Resolver to sort query logging configurations by. </p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortBy</code>, if any, as in the previous request.</p> </note> <p>Valid values include the following elements:</p> <ul> <li> <p> <code>Arn</code>: The ARN of the query logging configuration</p> </li> <li> <p> <code>AssociationCount</code>: The number of VPCs that are associated with the specified configuration </p> </li> <li> <p> <code>CreationTime</code>: The date and time that Resolver returned when the configuration was created</p> </li> <li> <p> <code>CreatorRequestId</code>: The value that was specified for <code>CreatorRequestId</code> when the configuration was created</p> </li> <li> <p> <code>DestinationArn</code>: The location that logs are sent to</p> </li> <li> <p> <code>Id</code>: The ID of the configuration</p> </li> <li> <p> <code>Name</code>: The name of the configuration</p> </li> <li> <p> <code>OwnerId</code>: The Amazon Web Services account number of the account that created the configuration</p> </li> <li> <p> <code>ShareStatus</code>: Whether the configuration is shared with other Amazon Web Services accounts or shared with the current account by another Amazon Web Services account. Sharing is configured through Resource Access Manager (RAM).</p> </li> <li> <p> <code>Status</code>: The current status of the configuration. Valid values include the following:</p> <ul> <li> <p> <code>CREATING</code>: Resolver is creating the query logging configuration.</p> </li> <li> <p> <code>CREATED</code>: The query logging configuration was successfully created. Resolver is logging queries that originate in the specified VPC.</p> </li> <li> <p> <code>DELETING</code>: Resolver is deleting this query logging configuration.</p> </li> <li> <p> <code>FAILED</code>: Resolver either couldn't create or couldn't delete the query logging configuration. Here are two common causes:</p> <ul> <li> <p>The specified destination (for example, an Amazon S3 bucket) was deleted.</p> </li> <li> <p>Permissions don't allow sending logs to the destination.</p> </li> </ul> </li> </ul> </li> </ul>",
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p>If you specified a value for <code>SortBy</code>, the order that you want query logging configurations to be listed in, <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <note> <p>If you submit a second or subsequent <code>ListResolverQueryLogConfigs</code> request and specify the <code>NextToken</code> parameter, you must use the same value for <code>SortOrder</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverQueryLogConfigsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverRuleAssociations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
      description:
        'Lists the associations that were created between Resolver rules and VPCs using the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of Resolver rules, such as Resolver rules that are associated with the same VPC ID.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRuleAssociations</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverRuleAssociationsResponseSchema),
  postXAmzTargetRoute53ResolverListResolverRules: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListResolverRules',
      description:
        'Lists the Resolver rules that were created using the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An optional specification to return a subset of Resolver rules, such as all Resolver rules that are associated with the same Resolver endpoint.</p> <note> <p>If you submit a second or subsequent <code>ListResolverRules</code> request and specify the <code>NextToken</code> parameter, you must use the same values for <code>Filters</code>, if any, as in the previous request.</p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResolverRulesResponseSchema),
  postXAmzTargetRoute53ResolverListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
      description: 'Lists the tags that you associated with the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) for the resource that you want to list tags for.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
      description:
        'Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
      successDescription: 'Success',
    })
    .input(PutFirewallRuleGroupPolicyRequestSchema)
    .output(PutFirewallRuleGroupPolicyResponseSchema),
  postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
      description:
        'Specifies an Amazon Web Services account that you want to share a query logging configuration with, the query logging configuration that you want to share, and the operations that you want the account to be able to perform on the configuration.',
      successDescription: 'Success',
    })
    .input(PutResolverQueryLogConfigPolicyRequestSchema)
    .output(PutResolverQueryLogConfigPolicyResponseSchema),
  postXAmzTargetRoute53ResolverPutResolverRulePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
      description:
        'Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule.',
      successDescription: 'Success',
    })
    .input(PutResolverRulePolicyRequestSchema)
    .output(PutResolverRulePolicyResponseSchema),
  postXAmzTargetRoute53ResolverTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.TagResource',
      description: 'Adds one or more tags to a specified resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetRoute53ResolverUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UntagResource',
      description: 'Removes one or more tags from a specified resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetRoute53ResolverUpdateFirewallConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
      description:
        'Updates the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
      successDescription: 'Success',
    })
    .input(UpdateFirewallConfigRequestSchema)
    .output(UpdateFirewallConfigResponseSchema),
  postXAmzTargetRoute53ResolverUpdateFirewallDomains: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
      description: 'Updates the firewall domain list from an array of domain specifications. ',
      successDescription: 'Success',
    })
    .input(UpdateFirewallDomainsRequestSchema)
    .output(UpdateFirewallDomainsResponseSchema),
  postXAmzTargetRoute53ResolverUpdateFirewallRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
      description: 'Updates the specified firewall rule. ',
      successDescription: 'Success',
    })
    .input(UpdateFirewallRuleRequestSchema)
    .output(UpdateFirewallRuleResponseSchema),
  postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
      description:
        'Changes the association of a <a>FirewallRuleGroup</a> with a VPC. The association enables DNS filtering for the VPC. ',
      successDescription: 'Success',
    })
    .input(UpdateFirewallRuleGroupAssociationRequestSchema)
    .output(UpdateFirewallRuleGroupAssociationResponseSchema),
  postXAmzTargetRoute53ResolverUpdateResolverConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
      description:
        'Updates the behavior configuration of Route 53 Resolver behavior for a single VPC from Amazon Virtual Private Cloud.',
      successDescription: 'Success',
    })
    .input(UpdateResolverConfigRequestSchema)
    .output(UpdateResolverConfigResponseSchema),
  postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
      description:
        'Updates an existing DNSSEC validation configuration. If there is no existing DNSSEC validation configuration, one is created.',
      successDescription: 'Success',
    })
    .input(UpdateResolverDnssecConfigRequestSchema)
    .output(UpdateResolverDnssecConfigResponseSchema),
  postXAmzTargetRoute53ResolverUpdateResolverEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
      description:
        "Updates the name, or enpoint type for an inbound or an outbound Resolver endpoint. You can only update between IPV4 and DUALSTACK, IPV6 endpoint type can't be updated to other type. ",
      successDescription: 'Success',
    })
    .input(UpdateResolverEndpointRequestSchema)
    .output(UpdateResolverEndpointResponseSchema),
  postXAmzTargetRoute53ResolverUpdateResolverRule: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=Route53Resolver.UpdateResolverRule',
      description:
        "Updates settings for a specified Resolver rule. <code>ResolverRuleId</code> is required, and all other parameters are optional. If you don't specify a parameter, it retains its current value.",
      successDescription: 'Success',
    })
    .input(UpdateResolverRuleRequestSchema)
    .output(UpdateResolverRuleResponseSchema),
}
