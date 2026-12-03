import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateAdminAccountRequestSchema,
  AssociateThirdPartyFirewallRequestSchema,
  AssociateThirdPartyFirewallResponseSchema,
  BatchAssociateResourceRequestSchema,
  BatchAssociateResourceResponseSchema,
  BatchDisassociateResourceRequestSchema,
  BatchDisassociateResourceResponseSchema,
  BooleanSchema,
  DeleteAppsListRequestSchema,
  DeleteNotificationChannelRequestSchema,
  DeletePolicyRequestSchema,
  DeleteProtocolsListRequestSchema,
  DeleteResourceSetRequestSchema,
  DisassociateAdminAccountRequestSchema,
  DisassociateThirdPartyFirewallRequestSchema,
  DisassociateThirdPartyFirewallResponseSchema,
  GetAdminAccountRequestSchema,
  GetAdminAccountResponseSchema,
  GetAdminScopeRequestSchema,
  GetAdminScopeResponseSchema,
  GetAppsListRequestSchema,
  GetAppsListResponseSchema,
  GetComplianceDetailRequestSchema,
  GetComplianceDetailResponseSchema,
  GetNotificationChannelRequestSchema,
  GetNotificationChannelResponseSchema,
  GetPolicyRequestSchema,
  GetPolicyResponseSchema,
  GetProtectionStatusRequestSchema,
  GetProtectionStatusResponseSchema,
  GetProtocolsListRequestSchema,
  GetProtocolsListResponseSchema,
  GetResourceSetRequestSchema,
  GetResourceSetResponseSchema,
  GetThirdPartyFirewallAssociationStatusRequestSchema,
  GetThirdPartyFirewallAssociationStatusResponseSchema,
  GetViolationDetailsRequestSchema,
  GetViolationDetailsResponseSchema,
  ListAdminAccountsForOrganizationResponseSchema,
  ListAdminsManagingAccountResponseSchema,
  ListAppsListsResponseSchema,
  ListComplianceStatusResponseSchema,
  ListDiscoveredResourcesRequestSchema,
  ListDiscoveredResourcesResponseSchema,
  ListMemberAccountsResponseSchema,
  ListPoliciesResponseSchema,
  ListProtocolsListsResponseSchema,
  ListResourceSetResourcesRequestSchema,
  ListResourceSetResourcesResponseSchema,
  ListResourceSetsRequestSchema,
  ListResourceSetsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  PolicyIdSchema,
  PutAdminAccountRequestSchema,
  PutAppsListRequestSchema,
  PutAppsListResponseSchema,
  PutNotificationChannelRequestSchema,
  PutPolicyRequestSchema,
  PutPolicyResponseSchema,
  PutProtocolsListRequestSchema,
  PutProtocolsListResponseSchema,
  PutResourceSetRequestSchema,
  PutResourceSetResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  ThirdPartyFirewallSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSFMS20180101AssociateAdminAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
      description:
        '<p>Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect.</p> <p>For information about working with Firewall Manager administrator accounts, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(AssociateAdminAccountRequestSchema),
  postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
      description:
        "Sets the Firewall Manager policy administrator as a tenant administrator of a third-party firewall service. A tenant is an instance of the third-party firewall service that's associated with your Amazon Web Services customer account.",
      successDescription: 'Success',
    })
    .input(AssociateThirdPartyFirewallRequestSchema)
    .output(AssociateThirdPartyFirewallResponseSchema),
  postXAmzTargetAWSFMS20180101BatchAssociateResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
      description: 'Associate resources to a Firewall Manager resource set.',
      successDescription: 'Success',
    })
    .input(BatchAssociateResourceRequestSchema)
    .output(BatchAssociateResourceResponseSchema),
  postXAmzTargetAWSFMS20180101BatchDisassociateResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
      description: 'Disassociates resources from a Firewall Manager resource set.',
      successDescription: 'Success',
    })
    .input(BatchDisassociateResourceRequestSchema)
    .output(BatchDisassociateResourceResponseSchema),
  postXAmzTargetAWSFMS20180101DeleteAppsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
      description: 'Permanently deletes an Firewall Manager applications list.',
      successDescription: 'Success',
    })
    .input(DeleteAppsListRequestSchema),
  postXAmzTargetAWSFMS20180101DeleteNotificationChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
      description:
        'Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
      successDescription: 'Success',
    })
    .input(DeleteNotificationChannelRequestSchema),
  postXAmzTargetAWSFMS20180101DeletePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
      description: 'Permanently deletes an Firewall Manager policy. ',
      successDescription: 'Success',
    })
    .input(DeletePolicyRequestSchema),
  postXAmzTargetAWSFMS20180101DeleteProtocolsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
      description: 'Permanently deletes an Firewall Manager protocols list.',
      successDescription: 'Success',
    })
    .input(DeleteProtocolsListRequestSchema),
  postXAmzTargetAWSFMS20180101DeleteResourceSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
      description: 'Deletes the specified <a>ResourceSet</a>.',
      successDescription: 'Success',
    })
    .input(DeleteResourceSetRequestSchema),
  postXAmzTargetAWSFMS20180101DisassociateAdminAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
      description:
        '<p>Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a <a>PutAdminAccount</a> request. To set an account as a default administrator account, you must submit an <a>AssociateAdminAccount</a> request.</p> <p>Disassociation of the default administrator account follows the first in, last out principle. If you are the default administrator, all Firewall Manager administrators within the organization must first disassociate their accounts before you can disassociate your account.</p>',
      successDescription: 'Success',
    })
    .input(DisassociateAdminAccountRequestSchema),
  postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
      description:
        'Disassociates a Firewall Manager policy administrator from a third-party firewall tenant. When you call <code>DisassociateThirdPartyFirewall</code>, the third-party firewall vendor deletes all of the firewalls that are associated with the account.',
      successDescription: 'Success',
    })
    .input(DisassociateThirdPartyFirewallRequestSchema)
    .output(DisassociateThirdPartyFirewallResponseSchema),
  postXAmzTargetAWSFMS20180101GetAdminAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
      description:
        'Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator.',
      successDescription: 'Success',
    })
    .input(GetAdminAccountRequestSchema)
    .output(GetAdminAccountResponseSchema),
  postXAmzTargetAWSFMS20180101GetAdminScope: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
      description:
        "Returns information about the specified account's administrative scope. The admistrative scope defines the resources that an Firewall Manager administrator can manage.",
      successDescription: 'Success',
    })
    .input(GetAdminScopeRequestSchema)
    .output(GetAdminScopeResponseSchema),
  postXAmzTargetAWSFMS20180101GetAppsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetAppsList',
      description: 'Returns information about the specified Firewall Manager applications list.',
      successDescription: 'Success',
    })
    .input(GetAppsListRequestSchema)
    .output(GetAppsListResponseSchema),
  postXAmzTargetAWSFMS20180101GetComplianceDetail: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
      description:
        "<p>Returns detailed compliance information about the specified member account. Details include resources that are in and out of compliance with the specified policy. </p> <ul> <li> <p>Resources are considered noncompliant for WAF and Shield Advanced policies if the specified policy has not been applied to them.</p> </li> <li> <p>Resources are considered noncompliant for security group policies if they are in scope of the policy, they violate one or more of the policy rules, and remediation is disabled or not possible.</p> </li> <li> <p>Resources are considered noncompliant for Network Firewall policies if a firewall is missing in the VPC, if the firewall endpoint isn't set up in an expected Availability Zone and subnet, if a subnet created by the Firewall Manager doesn't have the expected route table, and for modifications to a firewall policy that violate the Firewall Manager policy's rules.</p> </li> <li> <p>Resources are considered noncompliant for DNS Firewall policies if a DNS Firewall rule group is missing from the rule group associations for the VPC. </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(GetComplianceDetailRequestSchema)
    .output(GetComplianceDetailResponseSchema),
  postXAmzTargetAWSFMS20180101GetNotificationChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
      description:
        'Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
      successDescription: 'Success',
    })
    .input(GetNotificationChannelRequestSchema)
    .output(GetNotificationChannelResponseSchema),
  postXAmzTargetAWSFMS20180101GetPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
      description: 'Returns information about the specified Firewall Manager policy.',
      successDescription: 'Success',
    })
    .input(GetPolicyRequestSchema)
    .output(GetPolicyResponseSchema),
  postXAmzTargetAWSFMS20180101GetProtectionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
      description:
        'If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.',
      successDescription: 'Success',
    })
    .input(GetProtectionStatusRequestSchema)
    .output(GetProtectionStatusResponseSchema),
  postXAmzTargetAWSFMS20180101GetProtocolsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
      description: 'Returns information about the specified Firewall Manager protocols list.',
      successDescription: 'Success',
    })
    .input(GetProtocolsListRequestSchema)
    .output(GetProtocolsListResponseSchema),
  postXAmzTargetAWSFMS20180101GetResourceSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
      description: 'Gets information about a specific resource set.',
      successDescription: 'Success',
    })
    .input(GetResourceSetRequestSchema)
    .output(GetResourceSetResponseSchema),
  postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
      description:
        'The onboarding status of a Firewall Manager admin account to third-party firewall vendor tenant.',
      successDescription: 'Success',
    })
    .input(GetThirdPartyFirewallAssociationStatusRequestSchema)
    .output(GetThirdPartyFirewallAssociationStatusResponseSchema),
  postXAmzTargetAWSFMS20180101GetViolationDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
      description:
        'Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(GetViolationDetailsRequestSchema)
    .output(GetViolationDetailsResponseSchema),
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
      description:
        "<p>Returns a <code>AdminAccounts</code> object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by <a>AssociateAdminAccount</a>.</p> <p>This operation can be called only from the organization's management account.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAdminAccountsForOrganizationResponseSchema),
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
      description:
        'Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their <a>AdminScope</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListAdminsManagingAccountResponseSchema),
  postXAmzTargetAWSFMS20180101ListAppsLists: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
      description: 'Returns an array of <code>AppsListDataSummary</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DefaultLists: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAppsListsResponseSchema),
  postXAmzTargetAWSFMS20180101ListComplianceStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
      description:
        'Returns an array of <code>PolicyComplianceStatus</code> objects. Use <code>PolicyComplianceStatus</code> to get a summary of which member accounts are protected by the specified policy. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        PolicyId: z.intersection(
          PolicyIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the Firewall Manager policy that you want the details for.',
            }),
        ),
      }),
    )
    .output(ListComplianceStatusResponseSchema),
  postXAmzTargetAWSFMS20180101ListDiscoveredResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
      description:
        "Returns an array of resources in the organization's accounts that are available to be associated with a resource set.",
      successDescription: 'Success',
    })
    .input(ListDiscoveredResourcesRequestSchema)
    .output(ListDiscoveredResourcesResponseSchema),
  postXAmzTargetAWSFMS20180101ListMemberAccounts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
      description:
        "<p>Returns a <code>MemberAccounts</code> object that lists the member accounts in the administrator's Amazon Web Services organization.</p> <p>Either an Firewall Manager administrator or the organization's management account can make this request.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListMemberAccountsResponseSchema),
  postXAmzTargetAWSFMS20180101ListPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
      description: 'Returns an array of <code>PolicySummary</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListPoliciesResponseSchema),
  postXAmzTargetAWSFMS20180101ListProtocolsLists: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
      description: 'Returns an array of <code>ProtocolsListDataSummary</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DefaultLists: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProtocolsListsResponseSchema),
  postXAmzTargetAWSFMS20180101ListResourceSetResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
      description: 'Returns an array of resources that are currently associated to a resource set.',
      successDescription: 'Success',
    })
    .input(ListResourceSetResourcesRequestSchema)
    .output(ListResourceSetResourcesResponseSchema),
  postXAmzTargetAWSFMS20180101ListResourceSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
      description: 'Returns an array of <code>ResourceSetSummary</code> objects.',
      successDescription: 'Success',
    })
    .input(ListResourceSetsRequestSchema)
    .output(ListResourceSetsResponseSchema),
  postXAmzTargetAWSFMS20180101ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
      description: 'Retrieves the list of tags for the specified Amazon Web Services resource. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
      description:
        "Retrieves a list of all of the third-party firewall policies that are associated with the third-party firewall administrator's account.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ThirdPartyFirewall: z.intersection(
          ThirdPartyFirewallSchema,
          z.any().meta({ description: 'The name of the third-party firewall vendor.' }),
        ),
      }),
    )
    .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema),
  postXAmzTargetAWSFMS20180101PutAdminAccount: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
      description:
        'Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. Only the organization\'s management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn\'t a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
      successDescription: 'Success',
    })
    .input(PutAdminAccountRequestSchema),
  postXAmzTargetAWSFMS20180101PutAppsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
      description: 'Creates an Firewall Manager applications list.',
      successDescription: 'Success',
    })
    .input(PutAppsListRequestSchema)
    .output(PutAppsListResponseSchema),
  postXAmzTargetAWSFMS20180101PutNotificationChannel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
      description:
        '<p>Designates the IAM role and Amazon Simple Notification Service (SNS) topic that Firewall Manager uses to record SNS logs.</p> <p>To perform this action outside of the console, you must first configure the SNS topic\'s access policy to allow the <code>SnsRoleName</code> to publish SNS logs. If the <code>SnsRoleName</code> provided is a role other than the <code>AWSServiceRoleForFMS</code> service-linked role, this role must have a trust relationship configured to allow the Firewall Manager service principal <code>fms.amazonaws.com</code> to assume this role. For information about configuring an SNS access policy, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/fms-security_iam_service-with-iam.html#fms-security_iam_service-with-iam-roles-service">Service roles for Firewall Manager</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutNotificationChannelRequestSchema),
  postXAmzTargetAWSFMS20180101PutPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutPolicy',
      description:
        '<p>Creates an Firewall Manager policy.</p> <p>Firewall Manager provides the following types of policies: </p> <ul> <li> <p>An WAF policy (type WAFV2), which defines rule groups to run first in the corresponding WAF web ACL and rule groups to run last in the web ACL.</p> </li> <li> <p>An WAF Classic policy (type WAF), which defines a rule group. </p> </li> <li> <p>A Shield Advanced policy, which applies Shield Advanced protection to specified accounts and resources.</p> </li> <li> <p>A security group policy, which manages VPC security groups across your Amazon Web Services organization. </p> </li> <li> <p>An Network Firewall policy, which provides firewall rules to filter network traffic in specified Amazon VPCs.</p> </li> <li> <p>A DNS Firewall policy, which provides Route 53 Resolver DNS Firewall rules to filter DNS queries for specified VPCs.</p> </li> </ul> <p>Each policy is specific to one of the types. If you want to enforce more than one policy type across accounts, create multiple policies. You can create multiple policies for each type.</p> <p>You must be subscribed to Shield Advanced to create a Shield Advanced policy. For more information about subscribing to Shield Advanced, see <a href="https://docs.aws.amazon.com/waf/latest/DDOSAPIReference/API_CreateSubscription.html">CreateSubscription</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutPolicyRequestSchema)
    .output(PutPolicyResponseSchema),
  postXAmzTargetAWSFMS20180101PutProtocolsList: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
      description: 'Creates an Firewall Manager protocols list.',
      successDescription: 'Success',
    })
    .input(PutProtocolsListRequestSchema)
    .output(PutProtocolsListResponseSchema),
  postXAmzTargetAWSFMS20180101PutResourceSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
      description:
        '<p>Creates the resource set.</p> <p>An Firewall Manager resource set defines the resources to import into an Firewall Manager policy from another Amazon Web Services service.</p>',
      successDescription: 'Success',
    })
    .input(PutResourceSetRequestSchema)
    .output(PutResourceSetResponseSchema),
  postXAmzTargetAWSFMS20180101TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.TagResource',
      description: 'Adds one or more tags to an Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSFMS20180101UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSFMS_20180101.UntagResource',
      description: 'Removes one or more tags from an Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
}
