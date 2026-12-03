import { oc } from '@orpc/contract'
import {
  AssociateWebACLRequestSchema,
  AssociateWebACLResponseSchema,
  CheckCapacityRequestSchema,
  CheckCapacityResponseSchema,
  CreateAPIKeyRequestSchema,
  CreateAPIKeyResponseSchema,
  CreateIPSetRequestSchema,
  CreateIPSetResponseSchema,
  CreateRegexPatternSetRequestSchema,
  CreateRegexPatternSetResponseSchema,
  CreateRuleGroupRequestSchema,
  CreateRuleGroupResponseSchema,
  CreateWebACLRequestSchema,
  CreateWebACLResponseSchema,
  DeleteFirewallManagerRuleGroupsRequestSchema,
  DeleteFirewallManagerRuleGroupsResponseSchema,
  DeleteIPSetRequestSchema,
  DeleteIPSetResponseSchema,
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
  DeleteRuleGroupRequestSchema,
  DeleteRuleGroupResponseSchema,
  DeleteWebACLRequestSchema,
  DeleteWebACLResponseSchema,
  DescribeManagedRuleGroupRequestSchema,
  DescribeManagedRuleGroupResponseSchema,
  DisassociateWebACLRequestSchema,
  DisassociateWebACLResponseSchema,
  GenerateMobileSdkReleaseUrlRequestSchema,
  GenerateMobileSdkReleaseUrlResponseSchema,
  GetDecryptedAPIKeyRequestSchema,
  GetDecryptedAPIKeyResponseSchema,
  GetIPSetRequestSchema,
  GetIPSetResponseSchema,
  GetLoggingConfigurationRequestSchema,
  GetLoggingConfigurationResponseSchema,
  GetManagedRuleSetRequestSchema,
  GetManagedRuleSetResponseSchema,
  GetMobileSdkReleaseRequestSchema,
  GetMobileSdkReleaseResponseSchema,
  GetPermissionPolicyRequestSchema,
  GetPermissionPolicyResponseSchema,
  GetRateBasedStatementManagedKeysRequestSchema,
  GetRateBasedStatementManagedKeysResponseSchema,
  GetRegexPatternSetRequestSchema,
  GetRegexPatternSetResponseSchema,
  GetRuleGroupRequestSchema,
  GetRuleGroupResponseSchema,
  GetSampledRequestsRequestSchema,
  GetSampledRequestsResponseSchema,
  GetWebACLForResourceRequestSchema,
  GetWebACLForResourceResponseSchema,
  GetWebACLRequestSchema,
  GetWebACLResponseSchema,
  ListAPIKeysRequestSchema,
  ListAPIKeysResponseSchema,
  ListAvailableManagedRuleGroupVersionsRequestSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
  ListAvailableManagedRuleGroupsRequestSchema,
  ListAvailableManagedRuleGroupsResponseSchema,
  ListIPSetsRequestSchema,
  ListIPSetsResponseSchema,
  ListLoggingConfigurationsRequestSchema,
  ListLoggingConfigurationsResponseSchema,
  ListManagedRuleSetsRequestSchema,
  ListManagedRuleSetsResponseSchema,
  ListMobileSdkReleasesRequestSchema,
  ListMobileSdkReleasesResponseSchema,
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
  ListRuleGroupsRequestSchema,
  ListRuleGroupsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  ListWebACLsRequestSchema,
  ListWebACLsResponseSchema,
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
  PutManagedRuleSetVersionsRequestSchema,
  PutManagedRuleSetVersionsResponseSchema,
  PutPermissionPolicyRequestSchema,
  PutPermissionPolicyResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateIPSetRequestSchema,
  UpdateIPSetResponseSchema,
  UpdateManagedRuleSetVersionExpiryDateRequestSchema,
  UpdateManagedRuleSetVersionExpiryDateResponseSchema,
  UpdateRegexPatternSetRequestSchema,
  UpdateRegexPatternSetResponseSchema,
  UpdateRuleGroupRequestSchema,
  UpdateRuleGroupResponseSchema,
  UpdateWebACLRequestSchema,
  UpdateWebACLResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSWAF20190729AssociateWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
      description:
        '<p>Associates a web ACL with a regional application resource, to protect the resource. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>For Amazon CloudFront, don\'t use this call. Instead, use your CloudFront distribution configuration. To associate a web ACL, in the CloudFront call <code>UpdateDistribution</code>, set the web ACL ID to the Amazon Resource Name (ARN) of the web ACL. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> in the <i>Amazon CloudFront Developer Guide</i>. </p> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p>',
      successDescription: 'Success',
    })
    .input(AssociateWebACLRequestSchema)
    .output(AssociateWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729CheckCapacity: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
      description:
        '<p>Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a <a>RuleGroup</a> or <a>WebACL</a>. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(CheckCapacityRequestSchema)
    .output(CheckCapacityResponseSchema),
  postXAmzTargetAWSWAF20190729CreateAPIKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
      description:
        '<p>Creates an API key for use in the integration of the CAPTCHA API in your JavaScript client applications. The integration lets you customize the placement and characteristics of the CAPTCHA puzzle for your end users. For more information about the CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p> <p>The CAPTCHA API requires a key that authorizes CAPTCHA use from the client application domain. You can use a single key for up to 5 domains. After you generate a key, you can copy it for use in your JavaScript integration. </p>',
      successDescription: 'Success',
    })
    .input(CreateAPIKeyRequestSchema)
    .output(CreateAPIKeyResponseSchema),
  postXAmzTargetAWSWAF20190729CreateIPSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
      description:
        "Creates an <a>IPSet</a>, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. ",
      successDescription: 'Success',
    })
    .input(CreateIPSetRequestSchema)
    .output(CreateIPSetResponseSchema),
  postXAmzTargetAWSWAF20190729CreateRegexPatternSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
      description:
        'Creates a <a>RegexPatternSet</a>, which you reference in a <a>RegexPatternSetReferenceStatement</a>, to have WAF inspect a web request component for the specified patterns.',
      successDescription: 'Success',
    })
    .input(CreateRegexPatternSetRequestSchema)
    .output(CreateRegexPatternSetResponseSchema),
  postXAmzTargetAWSWAF20190729CreateRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
      description:
        '<p>Creates a <a>RuleGroup</a> per the specifications provided. </p> <p> A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. </p>',
      successDescription: 'Success',
    })
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema),
  postXAmzTargetAWSWAF20190729CreateWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
      description:
        '<p>Creates a <a>WebACL</a> per the specifications provided.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
      successDescription: 'Success',
    })
    .input(CreateWebACLRequestSchema)
    .output(CreateWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
      description:
        '<p>Deletes all rule groups that are managed by Firewall Manager for the specified web ACL. </p> <p>You can only use this if <code>ManagedByFirewallManager</code> is false in the specified <a>WebACL</a>. </p>',
      successDescription: 'Success',
    })
    .input(DeleteFirewallManagerRuleGroupsRequestSchema)
    .output(DeleteFirewallManagerRuleGroupsResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteIPSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
      description: 'Deletes the specified <a>IPSet</a>. ',
      successDescription: 'Success',
    })
    .input(DeleteIPSetRequestSchema)
    .output(DeleteIPSetResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteLoggingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
      description: 'Deletes the <a>LoggingConfiguration</a> from the specified web ACL.',
      successDescription: 'Success',
    })
    .input(DeleteLoggingConfigurationRequestSchema)
    .output(DeleteLoggingConfigurationResponseSchema),
  postXAmzTargetAWSWAF20190729DeletePermissionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
      description:
        '<p>Permanently deletes an IAM policy from the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(DeletePermissionPolicyRequestSchema)
    .output(DeletePermissionPolicyResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteRegexPatternSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
      description: 'Deletes the specified <a>RegexPatternSet</a>.',
      successDescription: 'Success',
    })
    .input(DeleteRegexPatternSetRequestSchema)
    .output(DeleteRegexPatternSetResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
      description: 'Deletes the specified <a>RuleGroup</a>.',
      successDescription: 'Success',
    })
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema),
  postXAmzTargetAWSWAF20190729DeleteWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
      description:
        '<p>Deletes the specified <a>WebACL</a>. </p> <p>You can only use this if <code>ManagedByFirewallManager</code> is false in the specified <a>WebACL</a>. </p> <note> <p>Before deleting any web ACL, first disassociate it from all resources.</p> <ul> <li> <p>To retrieve a list of the resources that are associated with a web ACL, use the following calls:</p> <ul> <li> <p>For regional resources, call <a>ListResourcesForWebACL</a>.</p> </li> <li> <p>For Amazon CloudFront distributions, use the CloudFront call <code>ListDistributionsByWebACLId</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ListDistributionsByWebACLId.html">ListDistributionsByWebACLId</a> in the <i>Amazon CloudFront API Reference</i>. </p> </li> </ul> </li> <li> <p>To disassociate a resource from a web ACL, use the following calls:</p> <ul> <li> <p>For regional resources, call <a>DisassociateWebACL</a>.</p> </li> <li> <p>For Amazon CloudFront distributions, provide an empty web ACL ID in the CloudFront call <code>UpdateDistribution</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> in the <i>Amazon CloudFront API Reference</i>. </p> </li> </ul> </li> </ul> </note>',
      successDescription: 'Success',
    })
    .input(DeleteWebACLRequestSchema)
    .output(DeleteWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729DescribeManagedRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
      description:
        'Provides high-level information for a managed rule group, including descriptions of the rules. ',
      successDescription: 'Success',
    })
    .input(DescribeManagedRuleGroupRequestSchema)
    .output(DescribeManagedRuleGroupResponseSchema),
  postXAmzTargetAWSWAF20190729DisassociateWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
      description:
        '<p>Disassociates the specified regional application resource from any existing web ACL association. A resource can have at most one web ACL association. A regional application can be an Application Load Balancer (ALB), an Amazon API Gateway REST API, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p> <p>For Amazon CloudFront, don\'t use this call. Instead, use your CloudFront distribution configuration. To disassociate a web ACL, provide an empty web ACL ID in the CloudFront call <code>UpdateDistribution</code>. For information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_UpdateDistribution.html">UpdateDistribution</a> in the <i>Amazon CloudFront API Reference</i>. </p>',
      successDescription: 'Success',
    })
    .input(DisassociateWebACLRequestSchema)
    .output(DisassociateWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
      description:
        '<p>Generates a presigned download URL for the specified release of the mobile SDK.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GenerateMobileSdkReleaseUrlRequestSchema)
    .output(GenerateMobileSdkReleaseUrlResponseSchema),
  postXAmzTargetAWSWAF20190729GetDecryptedAPIKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
      description:
        'Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. ',
      successDescription: 'Success',
    })
    .input(GetDecryptedAPIKeyRequestSchema)
    .output(GetDecryptedAPIKeyResponseSchema),
  postXAmzTargetAWSWAF20190729GetIPSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetIPSet',
      description: 'Retrieves the specified <a>IPSet</a>.',
      successDescription: 'Success',
    })
    .input(GetIPSetRequestSchema)
    .output(GetIPSetResponseSchema),
  postXAmzTargetAWSWAF20190729GetLoggingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
      description: 'Returns the <a>LoggingConfiguration</a> for the specified web ACL.',
      successDescription: 'Success',
    })
    .input(GetLoggingConfigurationRequestSchema)
    .output(GetLoggingConfigurationResponseSchema),
  postXAmzTargetAWSWAF20190729GetManagedRuleSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
      description:
        '<p>Retrieves the specified managed rule set. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetManagedRuleSetRequestSchema)
    .output(GetManagedRuleSetResponseSchema),
  postXAmzTargetAWSWAF20190729GetMobileSdkRelease: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
      description:
        '<p>Retrieves information for the specified mobile SDK release, including release notes and tags.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetMobileSdkReleaseRequestSchema)
    .output(GetMobileSdkReleaseResponseSchema),
  postXAmzTargetAWSWAF20190729GetPermissionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
      description:
        '<p>Returns the IAM policy that is attached to the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      successDescription: 'Success',
    })
    .input(GetPermissionPolicyRequestSchema)
    .output(GetPermissionPolicyResponseSchema),
  postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
      description:
        "<p>Retrieves the keys that are currently blocked by a rate-based rule instance. The maximum number of managed keys that can be blocked for a single rate-based rule instance is 10,000. If more than 10,000 addresses exceed the rate limit, those with the highest rates are blocked.</p> <p>For a rate-based rule that you've defined inside a rule group, provide the name of the rule group reference statement in your request, in addition to the rate-based rule name and the web ACL name. </p> <p>WAF monitors web requests and manages keys independently for each unique combination of web ACL, optional rule group, and rate-based rule. For example, if you define a rate-based rule inside a rule group, and then use the rule group in a web ACL, WAF monitors web requests and manages keys for that web ACL, rule group reference statement, and rate-based rule instance. If you use the same rule group in a second web ACL, WAF monitors web requests and manages keys for this second usage completely independent of your first. </p>",
      successDescription: 'Success',
    })
    .input(GetRateBasedStatementManagedKeysRequestSchema)
    .output(GetRateBasedStatementManagedKeysResponseSchema),
  postXAmzTargetAWSWAF20190729GetRegexPatternSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
      description: 'Retrieves the specified <a>RegexPatternSet</a>.',
      successDescription: 'Success',
    })
    .input(GetRegexPatternSetRequestSchema)
    .output(GetRegexPatternSetResponseSchema),
  postXAmzTargetAWSWAF20190729GetRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
      description: 'Retrieves the specified <a>RuleGroup</a>.',
      successDescription: 'Success',
    })
    .input(GetRuleGroupRequestSchema)
    .output(GetRuleGroupResponseSchema),
  postXAmzTargetAWSWAF20190729GetSampledRequests: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
      description:
        '<p>Gets detailed information about a specified number of requests--a sample--that WAF randomly selects from among the first 5,000 requests that your Amazon Web Services resource received during a time range that you choose. You can specify a sample size of up to 500 requests, and you can specify any time range in the previous three hours.</p> <p> <code>GetSampledRequests</code> returns a time range, which is usually the time range that you specified. However, if your resource (such as a CloudFront distribution) received 5,000 requests before the specified time range elapsed, <code>GetSampledRequests</code> returns an updated time range. This new time range indicates the actual period during which WAF selected the requests in the sample.</p>',
      successDescription: 'Success',
    })
    .input(GetSampledRequestsRequestSchema)
    .output(GetSampledRequestsResponseSchema),
  postXAmzTargetAWSWAF20190729GetWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetWebACL',
      description: 'Retrieves the specified <a>WebACL</a>.',
      successDescription: 'Success',
    })
    .input(GetWebACLRequestSchema)
    .output(GetWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729GetWebACLForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
      description: 'Retrieves the <a>WebACL</a> for the specified resource. ',
      successDescription: 'Success',
    })
    .input(GetWebACLForResourceRequestSchema)
    .output(GetWebACLForResourceResponseSchema),
  postXAmzTargetAWSWAF20190729ListAPIKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
      description: "Retrieves a list of the API keys that you've defined for the specified scope. ",
      successDescription: 'Success',
    })
    .input(ListAPIKeysRequestSchema)
    .output(ListAPIKeysResponseSchema),
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
      description:
        'Returns a list of the available versions for the specified managed rule group. ',
      successDescription: 'Success',
    })
    .input(ListAvailableManagedRuleGroupVersionsRequestSchema)
    .output(ListAvailableManagedRuleGroupVersionsResponseSchema),
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
      description:
        "Retrieves an array of managed rule groups that are available for you to use. This list includes all Amazon Web Services Managed Rules rule groups and all of the Amazon Web Services Marketplace managed rule groups that you're subscribed to.",
      successDescription: 'Success',
    })
    .input(ListAvailableManagedRuleGroupsRequestSchema)
    .output(ListAvailableManagedRuleGroupsResponseSchema),
  postXAmzTargetAWSWAF20190729ListIPSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListIPSets',
      description:
        'Retrieves an array of <a>IPSetSummary</a> objects for the IP sets that you manage.',
      successDescription: 'Success',
    })
    .input(ListIPSetsRequestSchema)
    .output(ListIPSetsResponseSchema),
  postXAmzTargetAWSWAF20190729ListLoggingConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
      description: 'Retrieves an array of your <a>LoggingConfiguration</a> objects.',
      successDescription: 'Success',
    })
    .input(ListLoggingConfigurationsRequestSchema)
    .output(ListLoggingConfigurationsResponseSchema),
  postXAmzTargetAWSWAF20190729ListManagedRuleSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
      description:
        '<p>Retrieves the managed rule sets that you own. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(ListManagedRuleSetsRequestSchema)
    .output(ListManagedRuleSetsResponseSchema),
  postXAmzTargetAWSWAF20190729ListMobileSdkReleases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
      description:
        '<p>Retrieves a list of the available releases for the mobile SDK and the specified device platform. </p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(ListMobileSdkReleasesRequestSchema)
    .output(ListMobileSdkReleasesResponseSchema),
  postXAmzTargetAWSWAF20190729ListRegexPatternSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
      description:
        'Retrieves an array of <a>RegexPatternSetSummary</a> objects for the regex pattern sets that you manage.',
      successDescription: 'Success',
    })
    .input(ListRegexPatternSetsRequestSchema)
    .output(ListRegexPatternSetsResponseSchema),
  postXAmzTargetAWSWAF20190729ListResourcesForWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
      description:
        'Retrieves an array of the Amazon Resource Names (ARNs) for the regional resources that are associated with the specified web ACL. If you want the list of Amazon CloudFront resources, use the CloudFront call <code>ListDistributionsByWebACLId</code>. ',
      successDescription: 'Success',
    })
    .input(ListResourcesForWebACLRequestSchema)
    .output(ListResourcesForWebACLResponseSchema),
  postXAmzTargetAWSWAF20190729ListRuleGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
      description:
        'Retrieves an array of <a>RuleGroupSummary</a> objects for the rule groups that you manage. ',
      successDescription: 'Success',
    })
    .input(ListRuleGroupsRequestSchema)
    .output(ListRuleGroupsResponseSchema),
  postXAmzTargetAWSWAF20190729ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
      description:
        '<p>Retrieves the <a>TagInfoForResource</a> for the specified resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSWAF20190729ListWebACLs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
      description:
        'Retrieves an array of <a>WebACLSummary</a> objects for the web ACLs that you manage.',
      successDescription: 'Success',
    })
    .input(ListWebACLsRequestSchema)
    .output(ListWebACLsResponseSchema),
  postXAmzTargetAWSWAF20190729PutLoggingConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
      description:
        '<p>Enables the specified <a>LoggingConfiguration</a>, to start logging from a web ACL, according to the configuration provided. </p> <note> <p>This operation completely replaces any mutable specifications that you already have for a logging configuration with the ones that you provide to this call. </p> <p>To modify an existing logging configuration, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetLoggingConfiguration</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete logging configuration specification to this call</p> </li> </ol> </note> <note> <p>You can define one logging destination per web ACL.</p> </note> <p>You can access information about the traffic that WAF inspects using the following steps:</p> <ol> <li> <p>Create your logging destination. You can use an Amazon CloudWatch Logs log group, an Amazon Simple Storage Service (Amazon S3) bucket, or an Amazon Kinesis Data Firehose. </p> <p>The name that you give the destination must start with <code>aws-waf-logs-</code>. Depending on the type of destination, you might need to configure additional settings or permissions. </p> <p>For configuration requirements and pricing information for each destination type, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic</a> in the <i>WAF Developer Guide</i>.</p> </li> <li> <p>Associate your logging destination to your web ACL using a <code>PutLoggingConfiguration</code> request.</p> </li> </ol> <p>When you successfully enable logging using a <code>PutLoggingConfiguration</code> request, WAF creates an additional role or policy that is required to write logs to the logging destination. For an Amazon CloudWatch Logs log group, WAF creates a resource policy on the log group. For an Amazon S3 bucket, WAF creates a bucket policy. For an Amazon Kinesis Data Firehose, WAF creates a service-linked role.</p> <p>For additional information about web ACL logging, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/logging.html">Logging web ACL traffic information</a> in the <i>WAF Developer Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutLoggingConfigurationRequestSchema)
    .output(PutLoggingConfigurationResponseSchema),
  postXAmzTargetAWSWAF20190729PutManagedRuleSetVersions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
      description:
        '<p>Defines the versions of your managed rule set that you are offering to the customers. Customers see your offerings as managed rule groups with versioning.</p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note> <p>Customers retrieve their managed rule group list by calling <a>ListAvailableManagedRuleGroups</a>. The name that you provide here for your managed rule set is the name the customer sees for the corresponding managed rule group. Customers can retrieve the available versions for a managed rule group by calling <a>ListAvailableManagedRuleGroupVersions</a>. You provide a rule group specification for each version. For each managed rule set, you must specify a version that you recommend using. </p> <p>To initiate the expiration of a managed rule group version, use <a>UpdateManagedRuleSetVersionExpiryDate</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutManagedRuleSetVersionsRequestSchema)
    .output(PutManagedRuleSetVersionsResponseSchema),
  postXAmzTargetAWSWAF20190729PutPermissionPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
      description:
        '<p>Attaches an IAM policy to the specified resource. Use this to share a rule group across accounts.</p> <p>You must be the owner of the rule group to perform this operation.</p> <p>This action is subject to the following restrictions:</p> <ul> <li> <p>You can attach only one policy with each <code>PutPermissionPolicy</code> request.</p> </li> <li> <p>The ARN in the request must be a valid WAF <a>RuleGroup</a> ARN and the rule group must exist in the same Region.</p> </li> <li> <p>The user making the request must be the owner of the rule group.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(PutPermissionPolicyRequestSchema)
    .output(PutPermissionPolicyResponseSchema),
  postXAmzTargetAWSWAF20190729TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.TagResource',
      description:
        '<p>Associates tags with the specified Amazon Web Services resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing. For example, you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each Amazon Web Services resource, up to 50 tags for a resource.</p> <p>You can tag the Amazon Web Services resources that you manage through WAF: web ACLs, rule groups, IP sets, and regex pattern sets. You can\'t manage or view tags through the WAF console. </p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSWAF20190729UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UntagResource',
      description:
        'Disassociates tags from an Amazon Web Services resource. Tags are key:value pairs that you can associate with Amazon Web Services resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each Amazon Web Services resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSWAF20190729UpdateIPSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
      description:
        '<p>Updates the specified <a>IPSet</a>. </p> <note> <p>This operation completely replaces the mutable specifications that you already have for the IP set with the ones that you provide to this call. </p> <p>To modify an IP set, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetIPSet</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete IP set specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p>',
      successDescription: 'Success',
    })
    .input(UpdateIPSetRequestSchema)
    .output(UpdateIPSetResponseSchema),
  postXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
      description:
        '<p>Updates the expiration information for your managed rule set. Use this to initiate the expiration of a managed rule group version. After you initiate expiration for a version, WAF excludes it from the response to <a>ListAvailableManagedRuleGroupVersions</a> for the managed rule group. </p> <note> <p>This is intended for use only by vendors of managed rule sets. Vendors are Amazon Web Services and Amazon Web Services Marketplace sellers. </p> <p>Vendors, you can use the managed rule set APIs to provide controlled rollout of your versioned managed rule group offerings for your customers. The APIs are <code>ListManagedRuleSets</code>, <code>GetManagedRuleSet</code>, <code>PutManagedRuleSetVersions</code>, and <code>UpdateManagedRuleSetVersionExpiryDate</code>.</p> </note>',
      successDescription: 'Success',
    })
    .input(UpdateManagedRuleSetVersionExpiryDateRequestSchema)
    .output(UpdateManagedRuleSetVersionExpiryDateResponseSchema),
  postXAmzTargetAWSWAF20190729UpdateRegexPatternSet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
      description:
        '<p>Updates the specified <a>RegexPatternSet</a>.</p> <note> <p>This operation completely replaces the mutable specifications that you already have for the regex pattern set with the ones that you provide to this call. </p> <p>To modify a regex pattern set, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetRegexPatternSet</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete regex pattern set specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p>',
      successDescription: 'Success',
    })
    .input(UpdateRegexPatternSetRequestSchema)
    .output(UpdateRegexPatternSetResponseSchema),
  postXAmzTargetAWSWAF20190729UpdateRuleGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
      description:
        '<p>Updates the specified <a>RuleGroup</a>.</p> <note> <p>This operation completely replaces the mutable specifications that you already have for the rule group with the ones that you provide to this call. </p> <p>To modify a rule group, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetRuleGroup</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete rule group specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p> <p> A rule group defines a collection of rules to inspect and control web requests that you can use in a <a>WebACL</a>. When you create a rule group, you define an immutable capacity limit. If you update a rule group, you must stay within the capacity. This allows others to reuse the rule group with confidence in its capacity requirements. </p>',
      successDescription: 'Success',
    })
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema),
  postXAmzTargetAWSWAF20190729UpdateWebACL: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
      description:
        '<p>Updates the specified <a>WebACL</a>. While updating a web ACL, WAF provides continuous coverage to the resources that you have associated with the web ACL. </p> <note> <p>This operation completely replaces the mutable specifications that you already have for the web ACL with the ones that you provide to this call. </p> <p>To modify a web ACL, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetWebACL</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete web ACL specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
      successDescription: 'Success',
    })
    .input(UpdateWebACLRequestSchema)
    .output(UpdateWebACLResponseSchema),
}
