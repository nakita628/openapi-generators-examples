import { initTRPC } from '@trpc/server'
import { XAmzTargetRoute53ResolverAssociateFirewallRuleGroupRouter } from './x-amz-target-route53-resolver-associate-firewall-rule-group'
import { XAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressRouter } from './x-amz-target-route53-resolver-associate-resolver-endpoint-ip-address'
import { XAmzTargetRoute53ResolverAssociateResolverQueryLogConfigRouter } from './x-amz-target-route53-resolver-associate-resolver-query-log-config'
import { XAmzTargetRoute53ResolverAssociateResolverRuleRouter } from './x-amz-target-route53-resolver-associate-resolver-rule'
import { XAmzTargetRoute53ResolverCreateFirewallDomainListRouter } from './x-amz-target-route53-resolver-create-firewall-domain-list'
import { XAmzTargetRoute53ResolverCreateFirewallRuleRouter } from './x-amz-target-route53-resolver-create-firewall-rule'
import { XAmzTargetRoute53ResolverCreateFirewallRuleGroupRouter } from './x-amz-target-route53-resolver-create-firewall-rule-group'
import { XAmzTargetRoute53ResolverCreateResolverEndpointRouter } from './x-amz-target-route53-resolver-create-resolver-endpoint'
import { XAmzTargetRoute53ResolverCreateResolverQueryLogConfigRouter } from './x-amz-target-route53-resolver-create-resolver-query-log-config'
import { XAmzTargetRoute53ResolverCreateResolverRuleRouter } from './x-amz-target-route53-resolver-create-resolver-rule'
import { XAmzTargetRoute53ResolverDeleteFirewallDomainListRouter } from './x-amz-target-route53-resolver-delete-firewall-domain-list'
import { XAmzTargetRoute53ResolverDeleteFirewallRuleRouter } from './x-amz-target-route53-resolver-delete-firewall-rule'
import { XAmzTargetRoute53ResolverDeleteFirewallRuleGroupRouter } from './x-amz-target-route53-resolver-delete-firewall-rule-group'
import { XAmzTargetRoute53ResolverDeleteResolverEndpointRouter } from './x-amz-target-route53-resolver-delete-resolver-endpoint'
import { XAmzTargetRoute53ResolverDeleteResolverQueryLogConfigRouter } from './x-amz-target-route53-resolver-delete-resolver-query-log-config'
import { XAmzTargetRoute53ResolverDeleteResolverRuleRouter } from './x-amz-target-route53-resolver-delete-resolver-rule'
import { XAmzTargetRoute53ResolverDisassociateFirewallRuleGroupRouter } from './x-amz-target-route53-resolver-disassociate-firewall-rule-group'
import { XAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressRouter } from './x-amz-target-route53-resolver-disassociate-resolver-endpoint-ip-address'
import { XAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigRouter } from './x-amz-target-route53-resolver-disassociate-resolver-query-log-config'
import { XAmzTargetRoute53ResolverDisassociateResolverRuleRouter } from './x-amz-target-route53-resolver-disassociate-resolver-rule'
import { XAmzTargetRoute53ResolverGetFirewallConfigRouter } from './x-amz-target-route53-resolver-get-firewall-config'
import { XAmzTargetRoute53ResolverGetFirewallDomainListRouter } from './x-amz-target-route53-resolver-get-firewall-domain-list'
import { XAmzTargetRoute53ResolverGetFirewallRuleGroupRouter } from './x-amz-target-route53-resolver-get-firewall-rule-group'
import { XAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationRouter } from './x-amz-target-route53-resolver-get-firewall-rule-group-association'
import { XAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyRouter } from './x-amz-target-route53-resolver-get-firewall-rule-group-policy'
import { XAmzTargetRoute53ResolverGetResolverConfigRouter } from './x-amz-target-route53-resolver-get-resolver-config'
import { XAmzTargetRoute53ResolverGetResolverDnssecConfigRouter } from './x-amz-target-route53-resolver-get-resolver-dnssec-config'
import { XAmzTargetRoute53ResolverGetResolverEndpointRouter } from './x-amz-target-route53-resolver-get-resolver-endpoint'
import { XAmzTargetRoute53ResolverGetResolverQueryLogConfigRouter } from './x-amz-target-route53-resolver-get-resolver-query-log-config'
import { XAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationRouter } from './x-amz-target-route53-resolver-get-resolver-query-log-config-association'
import { XAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyRouter } from './x-amz-target-route53-resolver-get-resolver-query-log-config-policy'
import { XAmzTargetRoute53ResolverGetResolverRuleRouter } from './x-amz-target-route53-resolver-get-resolver-rule'
import { XAmzTargetRoute53ResolverGetResolverRuleAssociationRouter } from './x-amz-target-route53-resolver-get-resolver-rule-association'
import { XAmzTargetRoute53ResolverGetResolverRulePolicyRouter } from './x-amz-target-route53-resolver-get-resolver-rule-policy'
import { XAmzTargetRoute53ResolverImportFirewallDomainsRouter } from './x-amz-target-route53-resolver-import-firewall-domains'
import { XAmzTargetRoute53ResolverListFirewallConfigsRouter } from './x-amz-target-route53-resolver-list-firewall-configs'
import { XAmzTargetRoute53ResolverListFirewallDomainListsRouter } from './x-amz-target-route53-resolver-list-firewall-domain-lists'
import { XAmzTargetRoute53ResolverListFirewallDomainsRouter } from './x-amz-target-route53-resolver-list-firewall-domains'
import { XAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsRouter } from './x-amz-target-route53-resolver-list-firewall-rule-group-associations'
import { XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter } from './x-amz-target-route53-resolver-list-firewall-rule-groups'
import { XAmzTargetRoute53ResolverListFirewallRulesRouter } from './x-amz-target-route53-resolver-list-firewall-rules'
import { XAmzTargetRoute53ResolverListResolverConfigsRouter } from './x-amz-target-route53-resolver-list-resolver-configs'
import { XAmzTargetRoute53ResolverListResolverDnssecConfigsRouter } from './x-amz-target-route53-resolver-list-resolver-dnssec-configs'
import { XAmzTargetRoute53ResolverListResolverEndpointIpAddressesRouter } from './x-amz-target-route53-resolver-list-resolver-endpoint-ip-addresses'
import { XAmzTargetRoute53ResolverListResolverEndpointsRouter } from './x-amz-target-route53-resolver-list-resolver-endpoints'
import { XAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsRouter } from './x-amz-target-route53-resolver-list-resolver-query-log-config-associations'
import { XAmzTargetRoute53ResolverListResolverQueryLogConfigsRouter } from './x-amz-target-route53-resolver-list-resolver-query-log-configs'
import { XAmzTargetRoute53ResolverListResolverRuleAssociationsRouter } from './x-amz-target-route53-resolver-list-resolver-rule-associations'
import { XAmzTargetRoute53ResolverListResolverRulesRouter } from './x-amz-target-route53-resolver-list-resolver-rules'
import { XAmzTargetRoute53ResolverListTagsForResourceRouter } from './x-amz-target-route53-resolver-list-tags-for-resource'
import { XAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyRouter } from './x-amz-target-route53-resolver-put-firewall-rule-group-policy'
import { XAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyRouter } from './x-amz-target-route53-resolver-put-resolver-query-log-config-policy'
import { XAmzTargetRoute53ResolverPutResolverRulePolicyRouter } from './x-amz-target-route53-resolver-put-resolver-rule-policy'
import { XAmzTargetRoute53ResolverTagResourceRouter } from './x-amz-target-route53-resolver-tag-resource'
import { XAmzTargetRoute53ResolverUntagResourceRouter } from './x-amz-target-route53-resolver-untag-resource'
import { XAmzTargetRoute53ResolverUpdateFirewallConfigRouter } from './x-amz-target-route53-resolver-update-firewall-config'
import { XAmzTargetRoute53ResolverUpdateFirewallDomainsRouter } from './x-amz-target-route53-resolver-update-firewall-domains'
import { XAmzTargetRoute53ResolverUpdateFirewallRuleRouter } from './x-amz-target-route53-resolver-update-firewall-rule'
import { XAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationRouter } from './x-amz-target-route53-resolver-update-firewall-rule-group-association'
import { XAmzTargetRoute53ResolverUpdateResolverConfigRouter } from './x-amz-target-route53-resolver-update-resolver-config'
import { XAmzTargetRoute53ResolverUpdateResolverDnssecConfigRouter } from './x-amz-target-route53-resolver-update-resolver-dnssec-config'
import { XAmzTargetRoute53ResolverUpdateResolverEndpointRouter } from './x-amz-target-route53-resolver-update-resolver-endpoint'
import { XAmzTargetRoute53ResolverUpdateResolverRuleRouter } from './x-amz-target-route53-resolver-update-resolver-rule'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetRoute53ResolverAssociateFirewallRuleGroup:
    XAmzTargetRoute53ResolverAssociateFirewallRuleGroupRouter,
  XAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress:
    XAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressRouter,
  XAmzTargetRoute53ResolverAssociateResolverQueryLogConfig:
    XAmzTargetRoute53ResolverAssociateResolverQueryLogConfigRouter,
  XAmzTargetRoute53ResolverAssociateResolverRule:
    XAmzTargetRoute53ResolverAssociateResolverRuleRouter,
  XAmzTargetRoute53ResolverCreateFirewallDomainList:
    XAmzTargetRoute53ResolverCreateFirewallDomainListRouter,
  XAmzTargetRoute53ResolverCreateFirewallRule: XAmzTargetRoute53ResolverCreateFirewallRuleRouter,
  XAmzTargetRoute53ResolverCreateFirewallRuleGroup:
    XAmzTargetRoute53ResolverCreateFirewallRuleGroupRouter,
  XAmzTargetRoute53ResolverCreateResolverEndpoint:
    XAmzTargetRoute53ResolverCreateResolverEndpointRouter,
  XAmzTargetRoute53ResolverCreateResolverQueryLogConfig:
    XAmzTargetRoute53ResolverCreateResolverQueryLogConfigRouter,
  XAmzTargetRoute53ResolverCreateResolverRule: XAmzTargetRoute53ResolverCreateResolverRuleRouter,
  XAmzTargetRoute53ResolverDeleteFirewallDomainList:
    XAmzTargetRoute53ResolverDeleteFirewallDomainListRouter,
  XAmzTargetRoute53ResolverDeleteFirewallRule: XAmzTargetRoute53ResolverDeleteFirewallRuleRouter,
  XAmzTargetRoute53ResolverDeleteFirewallRuleGroup:
    XAmzTargetRoute53ResolverDeleteFirewallRuleGroupRouter,
  XAmzTargetRoute53ResolverDeleteResolverEndpoint:
    XAmzTargetRoute53ResolverDeleteResolverEndpointRouter,
  XAmzTargetRoute53ResolverDeleteResolverQueryLogConfig:
    XAmzTargetRoute53ResolverDeleteResolverQueryLogConfigRouter,
  XAmzTargetRoute53ResolverDeleteResolverRule: XAmzTargetRoute53ResolverDeleteResolverRuleRouter,
  XAmzTargetRoute53ResolverDisassociateFirewallRuleGroup:
    XAmzTargetRoute53ResolverDisassociateFirewallRuleGroupRouter,
  XAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress:
    XAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressRouter,
  XAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig:
    XAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigRouter,
  XAmzTargetRoute53ResolverDisassociateResolverRule:
    XAmzTargetRoute53ResolverDisassociateResolverRuleRouter,
  XAmzTargetRoute53ResolverGetFirewallConfig: XAmzTargetRoute53ResolverGetFirewallConfigRouter,
  XAmzTargetRoute53ResolverGetFirewallDomainList:
    XAmzTargetRoute53ResolverGetFirewallDomainListRouter,
  XAmzTargetRoute53ResolverGetFirewallRuleGroup:
    XAmzTargetRoute53ResolverGetFirewallRuleGroupRouter,
  XAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation:
    XAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationRouter,
  XAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy:
    XAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyRouter,
  XAmzTargetRoute53ResolverGetResolverConfig: XAmzTargetRoute53ResolverGetResolverConfigRouter,
  XAmzTargetRoute53ResolverGetResolverDnssecConfig:
    XAmzTargetRoute53ResolverGetResolverDnssecConfigRouter,
  XAmzTargetRoute53ResolverGetResolverEndpoint: XAmzTargetRoute53ResolverGetResolverEndpointRouter,
  XAmzTargetRoute53ResolverGetResolverQueryLogConfig:
    XAmzTargetRoute53ResolverGetResolverQueryLogConfigRouter,
  XAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation:
    XAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationRouter,
  XAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy:
    XAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyRouter,
  XAmzTargetRoute53ResolverGetResolverRule: XAmzTargetRoute53ResolverGetResolverRuleRouter,
  XAmzTargetRoute53ResolverGetResolverRuleAssociation:
    XAmzTargetRoute53ResolverGetResolverRuleAssociationRouter,
  XAmzTargetRoute53ResolverGetResolverRulePolicy:
    XAmzTargetRoute53ResolverGetResolverRulePolicyRouter,
  XAmzTargetRoute53ResolverImportFirewallDomains:
    XAmzTargetRoute53ResolverImportFirewallDomainsRouter,
  XAmzTargetRoute53ResolverListFirewallConfigs: XAmzTargetRoute53ResolverListFirewallConfigsRouter,
  XAmzTargetRoute53ResolverListFirewallDomainLists:
    XAmzTargetRoute53ResolverListFirewallDomainListsRouter,
  XAmzTargetRoute53ResolverListFirewallDomains: XAmzTargetRoute53ResolverListFirewallDomainsRouter,
  XAmzTargetRoute53ResolverListFirewallRuleGroupAssociations:
    XAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsRouter,
  XAmzTargetRoute53ResolverListFirewallRuleGroups:
    XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter,
  XAmzTargetRoute53ResolverListFirewallRules: XAmzTargetRoute53ResolverListFirewallRulesRouter,
  XAmzTargetRoute53ResolverListResolverConfigs: XAmzTargetRoute53ResolverListResolverConfigsRouter,
  XAmzTargetRoute53ResolverListResolverDnssecConfigs:
    XAmzTargetRoute53ResolverListResolverDnssecConfigsRouter,
  XAmzTargetRoute53ResolverListResolverEndpointIpAddresses:
    XAmzTargetRoute53ResolverListResolverEndpointIpAddressesRouter,
  XAmzTargetRoute53ResolverListResolverEndpoints:
    XAmzTargetRoute53ResolverListResolverEndpointsRouter,
  XAmzTargetRoute53ResolverListResolverQueryLogConfigAssociations:
    XAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsRouter,
  XAmzTargetRoute53ResolverListResolverQueryLogConfigs:
    XAmzTargetRoute53ResolverListResolverQueryLogConfigsRouter,
  XAmzTargetRoute53ResolverListResolverRuleAssociations:
    XAmzTargetRoute53ResolverListResolverRuleAssociationsRouter,
  XAmzTargetRoute53ResolverListResolverRules: XAmzTargetRoute53ResolverListResolverRulesRouter,
  XAmzTargetRoute53ResolverListTagsForResource: XAmzTargetRoute53ResolverListTagsForResourceRouter,
  XAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy:
    XAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyRouter,
  XAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy:
    XAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyRouter,
  XAmzTargetRoute53ResolverPutResolverRulePolicy:
    XAmzTargetRoute53ResolverPutResolverRulePolicyRouter,
  XAmzTargetRoute53ResolverTagResource: XAmzTargetRoute53ResolverTagResourceRouter,
  XAmzTargetRoute53ResolverUntagResource: XAmzTargetRoute53ResolverUntagResourceRouter,
  XAmzTargetRoute53ResolverUpdateFirewallConfig:
    XAmzTargetRoute53ResolverUpdateFirewallConfigRouter,
  XAmzTargetRoute53ResolverUpdateFirewallDomains:
    XAmzTargetRoute53ResolverUpdateFirewallDomainsRouter,
  XAmzTargetRoute53ResolverUpdateFirewallRule: XAmzTargetRoute53ResolverUpdateFirewallRuleRouter,
  XAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation:
    XAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationRouter,
  XAmzTargetRoute53ResolverUpdateResolverConfig:
    XAmzTargetRoute53ResolverUpdateResolverConfigRouter,
  XAmzTargetRoute53ResolverUpdateResolverDnssecConfig:
    XAmzTargetRoute53ResolverUpdateResolverDnssecConfigRouter,
  XAmzTargetRoute53ResolverUpdateResolverEndpoint:
    XAmzTargetRoute53ResolverUpdateResolverEndpointRouter,
  XAmzTargetRoute53ResolverUpdateResolverRule: XAmzTargetRoute53ResolverUpdateResolverRuleRouter,
})
