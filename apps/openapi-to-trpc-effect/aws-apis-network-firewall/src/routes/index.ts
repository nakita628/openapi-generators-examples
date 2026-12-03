import { initTRPC } from '@trpc/server'
import { XAmzTargetNetworkFirewall20201112AssociateFirewallPolicyRouter } from './x-amz-target-network-firewall20201112-associate-firewall-policy'
import { XAmzTargetNetworkFirewall20201112AssociateSubnetsRouter } from './x-amz-target-network-firewall20201112-associate-subnets'
import { XAmzTargetNetworkFirewall20201112CreateFirewallRouter } from './x-amz-target-network-firewall20201112-create-firewall'
import { XAmzTargetNetworkFirewall20201112CreateFirewallPolicyRouter } from './x-amz-target-network-firewall20201112-create-firewall-policy'
import { XAmzTargetNetworkFirewall20201112CreateRuleGroupRouter } from './x-amz-target-network-firewall20201112-create-rule-group'
import { XAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationRouter } from './x-amz-target-network-firewall20201112-create-tls-inspection-configuration'
import { XAmzTargetNetworkFirewall20201112DeleteFirewallRouter } from './x-amz-target-network-firewall20201112-delete-firewall'
import { XAmzTargetNetworkFirewall20201112DeleteFirewallPolicyRouter } from './x-amz-target-network-firewall20201112-delete-firewall-policy'
import { XAmzTargetNetworkFirewall20201112DeleteResourcePolicyRouter } from './x-amz-target-network-firewall20201112-delete-resource-policy'
import { XAmzTargetNetworkFirewall20201112DeleteRuleGroupRouter } from './x-amz-target-network-firewall20201112-delete-rule-group'
import { XAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationRouter } from './x-amz-target-network-firewall20201112-delete-tls-inspection-configuration'
import { XAmzTargetNetworkFirewall20201112DescribeFirewallRouter } from './x-amz-target-network-firewall20201112-describe-firewall'
import { XAmzTargetNetworkFirewall20201112DescribeFirewallPolicyRouter } from './x-amz-target-network-firewall20201112-describe-firewall-policy'
import { XAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationRouter } from './x-amz-target-network-firewall20201112-describe-logging-configuration'
import { XAmzTargetNetworkFirewall20201112DescribeResourcePolicyRouter } from './x-amz-target-network-firewall20201112-describe-resource-policy'
import { XAmzTargetNetworkFirewall20201112DescribeRuleGroupRouter } from './x-amz-target-network-firewall20201112-describe-rule-group'
import { XAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataRouter } from './x-amz-target-network-firewall20201112-describe-rule-group-metadata'
import { XAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationRouter } from './x-amz-target-network-firewall20201112-describe-tls-inspection-configuration'
import { XAmzTargetNetworkFirewall20201112DisassociateSubnetsRouter } from './x-amz-target-network-firewall20201112-disassociate-subnets'
import { XAmzTargetNetworkFirewall20201112ListFirewallPoliciesRouter } from './x-amz-target-network-firewall20201112-list-firewall-policies'
import { XAmzTargetNetworkFirewall20201112ListFirewallsRouter } from './x-amz-target-network-firewall20201112-list-firewalls'
import { XAmzTargetNetworkFirewall20201112ListRuleGroupsRouter } from './x-amz-target-network-firewall20201112-list-rule-groups'
import { XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter } from './x-amz-target-network-firewall20201112-list-tls-inspection-configurations'
import { XAmzTargetNetworkFirewall20201112ListTagsForResourceRouter } from './x-amz-target-network-firewall20201112-list-tags-for-resource'
import { XAmzTargetNetworkFirewall20201112PutResourcePolicyRouter } from './x-amz-target-network-firewall20201112-put-resource-policy'
import { XAmzTargetNetworkFirewall20201112TagResourceRouter } from './x-amz-target-network-firewall20201112-tag-resource'
import { XAmzTargetNetworkFirewall20201112UntagResourceRouter } from './x-amz-target-network-firewall20201112-untag-resource'
import { XAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionRouter } from './x-amz-target-network-firewall20201112-update-firewall-delete-protection'
import { XAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionRouter } from './x-amz-target-network-firewall20201112-update-firewall-description'
import { XAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationRouter } from './x-amz-target-network-firewall20201112-update-firewall-encryption-configuration'
import { XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyRouter } from './x-amz-target-network-firewall20201112-update-firewall-policy'
import { XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionRouter } from './x-amz-target-network-firewall20201112-update-firewall-policy-change-protection'
import { XAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationRouter } from './x-amz-target-network-firewall20201112-update-logging-configuration'
import { XAmzTargetNetworkFirewall20201112UpdateRuleGroupRouter } from './x-amz-target-network-firewall20201112-update-rule-group'
import { XAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionRouter } from './x-amz-target-network-firewall20201112-update-subnet-change-protection'
import { XAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationRouter } from './x-amz-target-network-firewall20201112-update-tls-inspection-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetNetworkFirewall20201112AssociateFirewallPolicy:
    XAmzTargetNetworkFirewall20201112AssociateFirewallPolicyRouter,
  XAmzTargetNetworkFirewall20201112AssociateSubnets:
    XAmzTargetNetworkFirewall20201112AssociateSubnetsRouter,
  XAmzTargetNetworkFirewall20201112CreateFirewall:
    XAmzTargetNetworkFirewall20201112CreateFirewallRouter,
  XAmzTargetNetworkFirewall20201112CreateFirewallPolicy:
    XAmzTargetNetworkFirewall20201112CreateFirewallPolicyRouter,
  XAmzTargetNetworkFirewall20201112CreateRuleGroup:
    XAmzTargetNetworkFirewall20201112CreateRuleGroupRouter,
  XAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration:
    XAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationRouter,
  XAmzTargetNetworkFirewall20201112DeleteFirewall:
    XAmzTargetNetworkFirewall20201112DeleteFirewallRouter,
  XAmzTargetNetworkFirewall20201112DeleteFirewallPolicy:
    XAmzTargetNetworkFirewall20201112DeleteFirewallPolicyRouter,
  XAmzTargetNetworkFirewall20201112DeleteResourcePolicy:
    XAmzTargetNetworkFirewall20201112DeleteResourcePolicyRouter,
  XAmzTargetNetworkFirewall20201112DeleteRuleGroup:
    XAmzTargetNetworkFirewall20201112DeleteRuleGroupRouter,
  XAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration:
    XAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationRouter,
  XAmzTargetNetworkFirewall20201112DescribeFirewall:
    XAmzTargetNetworkFirewall20201112DescribeFirewallRouter,
  XAmzTargetNetworkFirewall20201112DescribeFirewallPolicy:
    XAmzTargetNetworkFirewall20201112DescribeFirewallPolicyRouter,
  XAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration:
    XAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationRouter,
  XAmzTargetNetworkFirewall20201112DescribeResourcePolicy:
    XAmzTargetNetworkFirewall20201112DescribeResourcePolicyRouter,
  XAmzTargetNetworkFirewall20201112DescribeRuleGroup:
    XAmzTargetNetworkFirewall20201112DescribeRuleGroupRouter,
  XAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata:
    XAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataRouter,
  XAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration:
    XAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationRouter,
  XAmzTargetNetworkFirewall20201112DisassociateSubnets:
    XAmzTargetNetworkFirewall20201112DisassociateSubnetsRouter,
  XAmzTargetNetworkFirewall20201112ListFirewallPolicies:
    XAmzTargetNetworkFirewall20201112ListFirewallPoliciesRouter,
  XAmzTargetNetworkFirewall20201112ListFirewalls:
    XAmzTargetNetworkFirewall20201112ListFirewallsRouter,
  XAmzTargetNetworkFirewall20201112ListRuleGroups:
    XAmzTargetNetworkFirewall20201112ListRuleGroupsRouter,
  XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations:
    XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter,
  XAmzTargetNetworkFirewall20201112ListTagsForResource:
    XAmzTargetNetworkFirewall20201112ListTagsForResourceRouter,
  XAmzTargetNetworkFirewall20201112PutResourcePolicy:
    XAmzTargetNetworkFirewall20201112PutResourcePolicyRouter,
  XAmzTargetNetworkFirewall20201112TagResource: XAmzTargetNetworkFirewall20201112TagResourceRouter,
  XAmzTargetNetworkFirewall20201112UntagResource:
    XAmzTargetNetworkFirewall20201112UntagResourceRouter,
  XAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection:
    XAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionRouter,
  XAmzTargetNetworkFirewall20201112UpdateFirewallDescription:
    XAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionRouter,
  XAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration:
    XAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationRouter,
  XAmzTargetNetworkFirewall20201112UpdateFirewallPolicy:
    XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyRouter,
  XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection:
    XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionRouter,
  XAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration:
    XAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationRouter,
  XAmzTargetNetworkFirewall20201112UpdateRuleGroup:
    XAmzTargetNetworkFirewall20201112UpdateRuleGroupRouter,
  XAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection:
    XAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionRouter,
  XAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration:
    XAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationRouter,
})
