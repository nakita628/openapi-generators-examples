import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSFMS20180101AssociateAdminAccountRouter } from './x-amz-target-awsfms20180101-associate-admin-account'
import { XAmzTargetAWSFMS20180101AssociateThirdPartyFirewallRouter } from './x-amz-target-awsfms20180101-associate-third-party-firewall'
import { XAmzTargetAWSFMS20180101BatchAssociateResourceRouter } from './x-amz-target-awsfms20180101-batch-associate-resource'
import { XAmzTargetAWSFMS20180101BatchDisassociateResourceRouter } from './x-amz-target-awsfms20180101-batch-disassociate-resource'
import { XAmzTargetAWSFMS20180101DeleteAppsListRouter } from './x-amz-target-awsfms20180101-delete-apps-list'
import { XAmzTargetAWSFMS20180101DeleteNotificationChannelRouter } from './x-amz-target-awsfms20180101-delete-notification-channel'
import { XAmzTargetAWSFMS20180101DeletePolicyRouter } from './x-amz-target-awsfms20180101-delete-policy'
import { XAmzTargetAWSFMS20180101DeleteProtocolsListRouter } from './x-amz-target-awsfms20180101-delete-protocols-list'
import { XAmzTargetAWSFMS20180101DeleteResourceSetRouter } from './x-amz-target-awsfms20180101-delete-resource-set'
import { XAmzTargetAWSFMS20180101DisassociateAdminAccountRouter } from './x-amz-target-awsfms20180101-disassociate-admin-account'
import { XAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallRouter } from './x-amz-target-awsfms20180101-disassociate-third-party-firewall'
import { XAmzTargetAWSFMS20180101GetAdminAccountRouter } from './x-amz-target-awsfms20180101-get-admin-account'
import { XAmzTargetAWSFMS20180101GetAdminScopeRouter } from './x-amz-target-awsfms20180101-get-admin-scope'
import { XAmzTargetAWSFMS20180101GetAppsListRouter } from './x-amz-target-awsfms20180101-get-apps-list'
import { XAmzTargetAWSFMS20180101GetComplianceDetailRouter } from './x-amz-target-awsfms20180101-get-compliance-detail'
import { XAmzTargetAWSFMS20180101GetNotificationChannelRouter } from './x-amz-target-awsfms20180101-get-notification-channel'
import { XAmzTargetAWSFMS20180101GetPolicyRouter } from './x-amz-target-awsfms20180101-get-policy'
import { XAmzTargetAWSFMS20180101GetProtectionStatusRouter } from './x-amz-target-awsfms20180101-get-protection-status'
import { XAmzTargetAWSFMS20180101GetProtocolsListRouter } from './x-amz-target-awsfms20180101-get-protocols-list'
import { XAmzTargetAWSFMS20180101GetResourceSetRouter } from './x-amz-target-awsfms20180101-get-resource-set'
import { XAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusRouter } from './x-amz-target-awsfms20180101-get-third-party-firewall-association-status'
import { XAmzTargetAWSFMS20180101GetViolationDetailsRouter } from './x-amz-target-awsfms20180101-get-violation-details'
import { XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter } from './x-amz-target-awsfms20180101-list-admin-accounts-for-organization'
import { XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter } from './x-amz-target-awsfms20180101-list-admins-managing-account'
import { XAmzTargetAWSFMS20180101ListAppsListsRouter } from './x-amz-target-awsfms20180101-list-apps-lists'
import { XAmzTargetAWSFMS20180101ListComplianceStatusRouter } from './x-amz-target-awsfms20180101-list-compliance-status'
import { XAmzTargetAWSFMS20180101ListDiscoveredResourcesRouter } from './x-amz-target-awsfms20180101-list-discovered-resources'
import { XAmzTargetAWSFMS20180101ListMemberAccountsRouter } from './x-amz-target-awsfms20180101-list-member-accounts'
import { XAmzTargetAWSFMS20180101ListPoliciesRouter } from './x-amz-target-awsfms20180101-list-policies'
import { XAmzTargetAWSFMS20180101ListProtocolsListsRouter } from './x-amz-target-awsfms20180101-list-protocols-lists'
import { XAmzTargetAWSFMS20180101ListResourceSetResourcesRouter } from './x-amz-target-awsfms20180101-list-resource-set-resources'
import { XAmzTargetAWSFMS20180101ListResourceSetsRouter } from './x-amz-target-awsfms20180101-list-resource-sets'
import { XAmzTargetAWSFMS20180101ListTagsForResourceRouter } from './x-amz-target-awsfms20180101-list-tags-for-resource'
import { XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesRouter } from './x-amz-target-awsfms20180101-list-third-party-firewall-firewall-policies'
import { XAmzTargetAWSFMS20180101PutAdminAccountRouter } from './x-amz-target-awsfms20180101-put-admin-account'
import { XAmzTargetAWSFMS20180101PutAppsListRouter } from './x-amz-target-awsfms20180101-put-apps-list'
import { XAmzTargetAWSFMS20180101PutNotificationChannelRouter } from './x-amz-target-awsfms20180101-put-notification-channel'
import { XAmzTargetAWSFMS20180101PutPolicyRouter } from './x-amz-target-awsfms20180101-put-policy'
import { XAmzTargetAWSFMS20180101PutProtocolsListRouter } from './x-amz-target-awsfms20180101-put-protocols-list'
import { XAmzTargetAWSFMS20180101PutResourceSetRouter } from './x-amz-target-awsfms20180101-put-resource-set'
import { XAmzTargetAWSFMS20180101TagResourceRouter } from './x-amz-target-awsfms20180101-tag-resource'
import { XAmzTargetAWSFMS20180101UntagResourceRouter } from './x-amz-target-awsfms20180101-untag-resource'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSFMS20180101AssociateAdminAccount:
    XAmzTargetAWSFMS20180101AssociateAdminAccountRouter,
  XAmzTargetAWSFMS20180101AssociateThirdPartyFirewall:
    XAmzTargetAWSFMS20180101AssociateThirdPartyFirewallRouter,
  XAmzTargetAWSFMS20180101BatchAssociateResource:
    XAmzTargetAWSFMS20180101BatchAssociateResourceRouter,
  XAmzTargetAWSFMS20180101BatchDisassociateResource:
    XAmzTargetAWSFMS20180101BatchDisassociateResourceRouter,
  XAmzTargetAWSFMS20180101DeleteAppsList: XAmzTargetAWSFMS20180101DeleteAppsListRouter,
  XAmzTargetAWSFMS20180101DeleteNotificationChannel:
    XAmzTargetAWSFMS20180101DeleteNotificationChannelRouter,
  XAmzTargetAWSFMS20180101DeletePolicy: XAmzTargetAWSFMS20180101DeletePolicyRouter,
  XAmzTargetAWSFMS20180101DeleteProtocolsList: XAmzTargetAWSFMS20180101DeleteProtocolsListRouter,
  XAmzTargetAWSFMS20180101DeleteResourceSet: XAmzTargetAWSFMS20180101DeleteResourceSetRouter,
  XAmzTargetAWSFMS20180101DisassociateAdminAccount:
    XAmzTargetAWSFMS20180101DisassociateAdminAccountRouter,
  XAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall:
    XAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallRouter,
  XAmzTargetAWSFMS20180101GetAdminAccount: XAmzTargetAWSFMS20180101GetAdminAccountRouter,
  XAmzTargetAWSFMS20180101GetAdminScope: XAmzTargetAWSFMS20180101GetAdminScopeRouter,
  XAmzTargetAWSFMS20180101GetAppsList: XAmzTargetAWSFMS20180101GetAppsListRouter,
  XAmzTargetAWSFMS20180101GetComplianceDetail: XAmzTargetAWSFMS20180101GetComplianceDetailRouter,
  XAmzTargetAWSFMS20180101GetNotificationChannel:
    XAmzTargetAWSFMS20180101GetNotificationChannelRouter,
  XAmzTargetAWSFMS20180101GetPolicy: XAmzTargetAWSFMS20180101GetPolicyRouter,
  XAmzTargetAWSFMS20180101GetProtectionStatus: XAmzTargetAWSFMS20180101GetProtectionStatusRouter,
  XAmzTargetAWSFMS20180101GetProtocolsList: XAmzTargetAWSFMS20180101GetProtocolsListRouter,
  XAmzTargetAWSFMS20180101GetResourceSet: XAmzTargetAWSFMS20180101GetResourceSetRouter,
  XAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus:
    XAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusRouter,
  XAmzTargetAWSFMS20180101GetViolationDetails: XAmzTargetAWSFMS20180101GetViolationDetailsRouter,
  XAmzTargetAWSFMS20180101ListAdminAccountsForOrganization:
    XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter,
  XAmzTargetAWSFMS20180101ListAdminsManagingAccount:
    XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter,
  XAmzTargetAWSFMS20180101ListAppsLists: XAmzTargetAWSFMS20180101ListAppsListsRouter,
  XAmzTargetAWSFMS20180101ListComplianceStatus: XAmzTargetAWSFMS20180101ListComplianceStatusRouter,
  XAmzTargetAWSFMS20180101ListDiscoveredResources:
    XAmzTargetAWSFMS20180101ListDiscoveredResourcesRouter,
  XAmzTargetAWSFMS20180101ListMemberAccounts: XAmzTargetAWSFMS20180101ListMemberAccountsRouter,
  XAmzTargetAWSFMS20180101ListPolicies: XAmzTargetAWSFMS20180101ListPoliciesRouter,
  XAmzTargetAWSFMS20180101ListProtocolsLists: XAmzTargetAWSFMS20180101ListProtocolsListsRouter,
  XAmzTargetAWSFMS20180101ListResourceSetResources:
    XAmzTargetAWSFMS20180101ListResourceSetResourcesRouter,
  XAmzTargetAWSFMS20180101ListResourceSets: XAmzTargetAWSFMS20180101ListResourceSetsRouter,
  XAmzTargetAWSFMS20180101ListTagsForResource: XAmzTargetAWSFMS20180101ListTagsForResourceRouter,
  XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies:
    XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesRouter,
  XAmzTargetAWSFMS20180101PutAdminAccount: XAmzTargetAWSFMS20180101PutAdminAccountRouter,
  XAmzTargetAWSFMS20180101PutAppsList: XAmzTargetAWSFMS20180101PutAppsListRouter,
  XAmzTargetAWSFMS20180101PutNotificationChannel:
    XAmzTargetAWSFMS20180101PutNotificationChannelRouter,
  XAmzTargetAWSFMS20180101PutPolicy: XAmzTargetAWSFMS20180101PutPolicyRouter,
  XAmzTargetAWSFMS20180101PutProtocolsList: XAmzTargetAWSFMS20180101PutProtocolsListRouter,
  XAmzTargetAWSFMS20180101PutResourceSet: XAmzTargetAWSFMS20180101PutResourceSetRouter,
  XAmzTargetAWSFMS20180101TagResource: XAmzTargetAWSFMS20180101TagResourceRouter,
  XAmzTargetAWSFMS20180101UntagResource: XAmzTargetAWSFMS20180101UntagResourceRouter,
})
