import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSWAFRegional20161128AssociateWebACLRouter } from './x-amz-target-awswaf-regional20161128-associate-web-acl'
import { XAmzTargetAWSWAFRegional20161128CreateByteMatchSetRouter } from './x-amz-target-awswaf-regional20161128-create-byte-match-set'
import { XAmzTargetAWSWAFRegional20161128CreateGeoMatchSetRouter } from './x-amz-target-awswaf-regional20161128-create-geo-match-set'
import { XAmzTargetAWSWAFRegional20161128CreateIPSetRouter } from './x-amz-target-awswaf-regional20161128-create-ip-set'
import { XAmzTargetAWSWAFRegional20161128CreateRateBasedRuleRouter } from './x-amz-target-awswaf-regional20161128-create-rate-based-rule'
import { XAmzTargetAWSWAFRegional20161128CreateRegexMatchSetRouter } from './x-amz-target-awswaf-regional20161128-create-regex-match-set'
import { XAmzTargetAWSWAFRegional20161128CreateRegexPatternSetRouter } from './x-amz-target-awswaf-regional20161128-create-regex-pattern-set'
import { XAmzTargetAWSWAFRegional20161128CreateRuleRouter } from './x-amz-target-awswaf-regional20161128-create-rule'
import { XAmzTargetAWSWAFRegional20161128CreateRuleGroupRouter } from './x-amz-target-awswaf-regional20161128-create-rule-group'
import { XAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetRouter } from './x-amz-target-awswaf-regional20161128-create-size-constraint-set'
import { XAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetRouter } from './x-amz-target-awswaf-regional20161128-create-sql-injection-match-set'
import { XAmzTargetAWSWAFRegional20161128CreateWebACLRouter } from './x-amz-target-awswaf-regional20161128-create-web-acl'
import { XAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackRouter } from './x-amz-target-awswaf-regional20161128-create-web-acl-migration-stack'
import { XAmzTargetAWSWAFRegional20161128CreateXssMatchSetRouter } from './x-amz-target-awswaf-regional20161128-create-xss-match-set'
import { XAmzTargetAWSWAFRegional20161128DeleteByteMatchSetRouter } from './x-amz-target-awswaf-regional20161128-delete-byte-match-set'
import { XAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetRouter } from './x-amz-target-awswaf-regional20161128-delete-geo-match-set'
import { XAmzTargetAWSWAFRegional20161128DeleteIPSetRouter } from './x-amz-target-awswaf-regional20161128-delete-ip-set'
import { XAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationRouter } from './x-amz-target-awswaf-regional20161128-delete-logging-configuration'
import { XAmzTargetAWSWAFRegional20161128DeletePermissionPolicyRouter } from './x-amz-target-awswaf-regional20161128-delete-permission-policy'
import { XAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleRouter } from './x-amz-target-awswaf-regional20161128-delete-rate-based-rule'
import { XAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetRouter } from './x-amz-target-awswaf-regional20161128-delete-regex-match-set'
import { XAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetRouter } from './x-amz-target-awswaf-regional20161128-delete-regex-pattern-set'
import { XAmzTargetAWSWAFRegional20161128DeleteRuleRouter } from './x-amz-target-awswaf-regional20161128-delete-rule'
import { XAmzTargetAWSWAFRegional20161128DeleteRuleGroupRouter } from './x-amz-target-awswaf-regional20161128-delete-rule-group'
import { XAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetRouter } from './x-amz-target-awswaf-regional20161128-delete-size-constraint-set'
import { XAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetRouter } from './x-amz-target-awswaf-regional20161128-delete-sql-injection-match-set'
import { XAmzTargetAWSWAFRegional20161128DeleteWebACLRouter } from './x-amz-target-awswaf-regional20161128-delete-web-acl'
import { XAmzTargetAWSWAFRegional20161128DeleteXssMatchSetRouter } from './x-amz-target-awswaf-regional20161128-delete-xss-match-set'
import { XAmzTargetAWSWAFRegional20161128DisassociateWebACLRouter } from './x-amz-target-awswaf-regional20161128-disassociate-web-acl'
import { XAmzTargetAWSWAFRegional20161128GetByteMatchSetRouter } from './x-amz-target-awswaf-regional20161128-get-byte-match-set'
import { XAmzTargetAWSWAFRegional20161128GetChangeTokenRouter } from './x-amz-target-awswaf-regional20161128-get-change-token'
import { XAmzTargetAWSWAFRegional20161128GetChangeTokenStatusRouter } from './x-amz-target-awswaf-regional20161128-get-change-token-status'
import { XAmzTargetAWSWAFRegional20161128GetGeoMatchSetRouter } from './x-amz-target-awswaf-regional20161128-get-geo-match-set'
import { XAmzTargetAWSWAFRegional20161128GetIPSetRouter } from './x-amz-target-awswaf-regional20161128-get-ip-set'
import { XAmzTargetAWSWAFRegional20161128GetLoggingConfigurationRouter } from './x-amz-target-awswaf-regional20161128-get-logging-configuration'
import { XAmzTargetAWSWAFRegional20161128GetPermissionPolicyRouter } from './x-amz-target-awswaf-regional20161128-get-permission-policy'
import { XAmzTargetAWSWAFRegional20161128GetRateBasedRuleRouter } from './x-amz-target-awswaf-regional20161128-get-rate-based-rule'
import { XAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysRouter } from './x-amz-target-awswaf-regional20161128-get-rate-based-rule-managed-keys'
import { XAmzTargetAWSWAFRegional20161128GetRegexMatchSetRouter } from './x-amz-target-awswaf-regional20161128-get-regex-match-set'
import { XAmzTargetAWSWAFRegional20161128GetRegexPatternSetRouter } from './x-amz-target-awswaf-regional20161128-get-regex-pattern-set'
import { XAmzTargetAWSWAFRegional20161128GetRuleRouter } from './x-amz-target-awswaf-regional20161128-get-rule'
import { XAmzTargetAWSWAFRegional20161128GetRuleGroupRouter } from './x-amz-target-awswaf-regional20161128-get-rule-group'
import { XAmzTargetAWSWAFRegional20161128GetSampledRequestsRouter } from './x-amz-target-awswaf-regional20161128-get-sampled-requests'
import { XAmzTargetAWSWAFRegional20161128GetSizeConstraintSetRouter } from './x-amz-target-awswaf-regional20161128-get-size-constraint-set'
import { XAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetRouter } from './x-amz-target-awswaf-regional20161128-get-sql-injection-match-set'
import { XAmzTargetAWSWAFRegional20161128GetWebACLRouter } from './x-amz-target-awswaf-regional20161128-get-web-acl'
import { XAmzTargetAWSWAFRegional20161128GetWebACLForResourceRouter } from './x-amz-target-awswaf-regional20161128-get-web-acl-for-resource'
import { XAmzTargetAWSWAFRegional20161128GetXssMatchSetRouter } from './x-amz-target-awswaf-regional20161128-get-xss-match-set'
import { XAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupRouter } from './x-amz-target-awswaf-regional20161128-list-activated-rules-in-rule-group'
import { XAmzTargetAWSWAFRegional20161128ListByteMatchSetsRouter } from './x-amz-target-awswaf-regional20161128-list-byte-match-sets'
import { XAmzTargetAWSWAFRegional20161128ListGeoMatchSetsRouter } from './x-amz-target-awswaf-regional20161128-list-geo-match-sets'
import { XAmzTargetAWSWAFRegional20161128ListIPSetsRouter } from './x-amz-target-awswaf-regional20161128-list-ip-sets'
import { XAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsRouter } from './x-amz-target-awswaf-regional20161128-list-logging-configurations'
import { XAmzTargetAWSWAFRegional20161128ListRateBasedRulesRouter } from './x-amz-target-awswaf-regional20161128-list-rate-based-rules'
import { XAmzTargetAWSWAFRegional20161128ListRegexMatchSetsRouter } from './x-amz-target-awswaf-regional20161128-list-regex-match-sets'
import { XAmzTargetAWSWAFRegional20161128ListRegexPatternSetsRouter } from './x-amz-target-awswaf-regional20161128-list-regex-pattern-sets'
import { XAmzTargetAWSWAFRegional20161128ListResourcesForWebACLRouter } from './x-amz-target-awswaf-regional20161128-list-resources-for-web-acl'
import { XAmzTargetAWSWAFRegional20161128ListRuleGroupsRouter } from './x-amz-target-awswaf-regional20161128-list-rule-groups'
import { XAmzTargetAWSWAFRegional20161128ListRulesRouter } from './x-amz-target-awswaf-regional20161128-list-rules'
import { XAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsRouter } from './x-amz-target-awswaf-regional20161128-list-size-constraint-sets'
import { XAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsRouter } from './x-amz-target-awswaf-regional20161128-list-sql-injection-match-sets'
import { XAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsRouter } from './x-amz-target-awswaf-regional20161128-list-subscribed-rule-groups'
import { XAmzTargetAWSWAFRegional20161128ListTagsForResourceRouter } from './x-amz-target-awswaf-regional20161128-list-tags-for-resource'
import { XAmzTargetAWSWAFRegional20161128ListWebACLsRouter } from './x-amz-target-awswaf-regional20161128-list-web-ac-ls'
import { XAmzTargetAWSWAFRegional20161128ListXssMatchSetsRouter } from './x-amz-target-awswaf-regional20161128-list-xss-match-sets'
import { XAmzTargetAWSWAFRegional20161128PutLoggingConfigurationRouter } from './x-amz-target-awswaf-regional20161128-put-logging-configuration'
import { XAmzTargetAWSWAFRegional20161128PutPermissionPolicyRouter } from './x-amz-target-awswaf-regional20161128-put-permission-policy'
import { XAmzTargetAWSWAFRegional20161128TagResourceRouter } from './x-amz-target-awswaf-regional20161128-tag-resource'
import { XAmzTargetAWSWAFRegional20161128UntagResourceRouter } from './x-amz-target-awswaf-regional20161128-untag-resource'
import { XAmzTargetAWSWAFRegional20161128UpdateByteMatchSetRouter } from './x-amz-target-awswaf-regional20161128-update-byte-match-set'
import { XAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetRouter } from './x-amz-target-awswaf-regional20161128-update-geo-match-set'
import { XAmzTargetAWSWAFRegional20161128UpdateIPSetRouter } from './x-amz-target-awswaf-regional20161128-update-ip-set'
import { XAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleRouter } from './x-amz-target-awswaf-regional20161128-update-rate-based-rule'
import { XAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetRouter } from './x-amz-target-awswaf-regional20161128-update-regex-match-set'
import { XAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetRouter } from './x-amz-target-awswaf-regional20161128-update-regex-pattern-set'
import { XAmzTargetAWSWAFRegional20161128UpdateRuleRouter } from './x-amz-target-awswaf-regional20161128-update-rule'
import { XAmzTargetAWSWAFRegional20161128UpdateRuleGroupRouter } from './x-amz-target-awswaf-regional20161128-update-rule-group'
import { XAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetRouter } from './x-amz-target-awswaf-regional20161128-update-size-constraint-set'
import { XAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetRouter } from './x-amz-target-awswaf-regional20161128-update-sql-injection-match-set'
import { XAmzTargetAWSWAFRegional20161128UpdateWebACLRouter } from './x-amz-target-awswaf-regional20161128-update-web-acl'
import { XAmzTargetAWSWAFRegional20161128UpdateXssMatchSetRouter } from './x-amz-target-awswaf-regional20161128-update-xss-match-set'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSWAFRegional20161128AssociateWebACL:
    XAmzTargetAWSWAFRegional20161128AssociateWebACLRouter,
  XAmzTargetAWSWAFRegional20161128CreateByteMatchSet:
    XAmzTargetAWSWAFRegional20161128CreateByteMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateGeoMatchSet:
    XAmzTargetAWSWAFRegional20161128CreateGeoMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateIPSet: XAmzTargetAWSWAFRegional20161128CreateIPSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateRateBasedRule:
    XAmzTargetAWSWAFRegional20161128CreateRateBasedRuleRouter,
  XAmzTargetAWSWAFRegional20161128CreateRegexMatchSet:
    XAmzTargetAWSWAFRegional20161128CreateRegexMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateRegexPatternSet:
    XAmzTargetAWSWAFRegional20161128CreateRegexPatternSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateRule: XAmzTargetAWSWAFRegional20161128CreateRuleRouter,
  XAmzTargetAWSWAFRegional20161128CreateRuleGroup:
    XAmzTargetAWSWAFRegional20161128CreateRuleGroupRouter,
  XAmzTargetAWSWAFRegional20161128CreateSizeConstraintSet:
    XAmzTargetAWSWAFRegional20161128CreateSizeConstraintSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSet:
    XAmzTargetAWSWAFRegional20161128CreateSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128CreateWebACL: XAmzTargetAWSWAFRegional20161128CreateWebACLRouter,
  XAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStack:
    XAmzTargetAWSWAFRegional20161128CreateWebACLMigrationStackRouter,
  XAmzTargetAWSWAFRegional20161128CreateXssMatchSet:
    XAmzTargetAWSWAFRegional20161128CreateXssMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteByteMatchSet:
    XAmzTargetAWSWAFRegional20161128DeleteByteMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteGeoMatchSet:
    XAmzTargetAWSWAFRegional20161128DeleteGeoMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteIPSet: XAmzTargetAWSWAFRegional20161128DeleteIPSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteLoggingConfiguration:
    XAmzTargetAWSWAFRegional20161128DeleteLoggingConfigurationRouter,
  XAmzTargetAWSWAFRegional20161128DeletePermissionPolicy:
    XAmzTargetAWSWAFRegional20161128DeletePermissionPolicyRouter,
  XAmzTargetAWSWAFRegional20161128DeleteRateBasedRule:
    XAmzTargetAWSWAFRegional20161128DeleteRateBasedRuleRouter,
  XAmzTargetAWSWAFRegional20161128DeleteRegexMatchSet:
    XAmzTargetAWSWAFRegional20161128DeleteRegexMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteRegexPatternSet:
    XAmzTargetAWSWAFRegional20161128DeleteRegexPatternSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteRule: XAmzTargetAWSWAFRegional20161128DeleteRuleRouter,
  XAmzTargetAWSWAFRegional20161128DeleteRuleGroup:
    XAmzTargetAWSWAFRegional20161128DeleteRuleGroupRouter,
  XAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSet:
    XAmzTargetAWSWAFRegional20161128DeleteSizeConstraintSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSet:
    XAmzTargetAWSWAFRegional20161128DeleteSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DeleteWebACL: XAmzTargetAWSWAFRegional20161128DeleteWebACLRouter,
  XAmzTargetAWSWAFRegional20161128DeleteXssMatchSet:
    XAmzTargetAWSWAFRegional20161128DeleteXssMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128DisassociateWebACL:
    XAmzTargetAWSWAFRegional20161128DisassociateWebACLRouter,
  XAmzTargetAWSWAFRegional20161128GetByteMatchSet:
    XAmzTargetAWSWAFRegional20161128GetByteMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128GetChangeToken:
    XAmzTargetAWSWAFRegional20161128GetChangeTokenRouter,
  XAmzTargetAWSWAFRegional20161128GetChangeTokenStatus:
    XAmzTargetAWSWAFRegional20161128GetChangeTokenStatusRouter,
  XAmzTargetAWSWAFRegional20161128GetGeoMatchSet:
    XAmzTargetAWSWAFRegional20161128GetGeoMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128GetIPSet: XAmzTargetAWSWAFRegional20161128GetIPSetRouter,
  XAmzTargetAWSWAFRegional20161128GetLoggingConfiguration:
    XAmzTargetAWSWAFRegional20161128GetLoggingConfigurationRouter,
  XAmzTargetAWSWAFRegional20161128GetPermissionPolicy:
    XAmzTargetAWSWAFRegional20161128GetPermissionPolicyRouter,
  XAmzTargetAWSWAFRegional20161128GetRateBasedRule:
    XAmzTargetAWSWAFRegional20161128GetRateBasedRuleRouter,
  XAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeys:
    XAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysRouter,
  XAmzTargetAWSWAFRegional20161128GetRegexMatchSet:
    XAmzTargetAWSWAFRegional20161128GetRegexMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128GetRegexPatternSet:
    XAmzTargetAWSWAFRegional20161128GetRegexPatternSetRouter,
  XAmzTargetAWSWAFRegional20161128GetRule: XAmzTargetAWSWAFRegional20161128GetRuleRouter,
  XAmzTargetAWSWAFRegional20161128GetRuleGroup: XAmzTargetAWSWAFRegional20161128GetRuleGroupRouter,
  XAmzTargetAWSWAFRegional20161128GetSampledRequests:
    XAmzTargetAWSWAFRegional20161128GetSampledRequestsRouter,
  XAmzTargetAWSWAFRegional20161128GetSizeConstraintSet:
    XAmzTargetAWSWAFRegional20161128GetSizeConstraintSetRouter,
  XAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSet:
    XAmzTargetAWSWAFRegional20161128GetSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128GetWebACL: XAmzTargetAWSWAFRegional20161128GetWebACLRouter,
  XAmzTargetAWSWAFRegional20161128GetWebACLForResource:
    XAmzTargetAWSWAFRegional20161128GetWebACLForResourceRouter,
  XAmzTargetAWSWAFRegional20161128GetXssMatchSet:
    XAmzTargetAWSWAFRegional20161128GetXssMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroup:
    XAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupRouter,
  XAmzTargetAWSWAFRegional20161128ListByteMatchSets:
    XAmzTargetAWSWAFRegional20161128ListByteMatchSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListGeoMatchSets:
    XAmzTargetAWSWAFRegional20161128ListGeoMatchSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListIPSets: XAmzTargetAWSWAFRegional20161128ListIPSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListLoggingConfigurations:
    XAmzTargetAWSWAFRegional20161128ListLoggingConfigurationsRouter,
  XAmzTargetAWSWAFRegional20161128ListRateBasedRules:
    XAmzTargetAWSWAFRegional20161128ListRateBasedRulesRouter,
  XAmzTargetAWSWAFRegional20161128ListRegexMatchSets:
    XAmzTargetAWSWAFRegional20161128ListRegexMatchSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListRegexPatternSets:
    XAmzTargetAWSWAFRegional20161128ListRegexPatternSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListResourcesForWebACL:
    XAmzTargetAWSWAFRegional20161128ListResourcesForWebACLRouter,
  XAmzTargetAWSWAFRegional20161128ListRuleGroups:
    XAmzTargetAWSWAFRegional20161128ListRuleGroupsRouter,
  XAmzTargetAWSWAFRegional20161128ListRules: XAmzTargetAWSWAFRegional20161128ListRulesRouter,
  XAmzTargetAWSWAFRegional20161128ListSizeConstraintSets:
    XAmzTargetAWSWAFRegional20161128ListSizeConstraintSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSets:
    XAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsRouter,
  XAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroups:
    XAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsRouter,
  XAmzTargetAWSWAFRegional20161128ListTagsForResource:
    XAmzTargetAWSWAFRegional20161128ListTagsForResourceRouter,
  XAmzTargetAWSWAFRegional20161128ListWebACLs: XAmzTargetAWSWAFRegional20161128ListWebACLsRouter,
  XAmzTargetAWSWAFRegional20161128ListXssMatchSets:
    XAmzTargetAWSWAFRegional20161128ListXssMatchSetsRouter,
  XAmzTargetAWSWAFRegional20161128PutLoggingConfiguration:
    XAmzTargetAWSWAFRegional20161128PutLoggingConfigurationRouter,
  XAmzTargetAWSWAFRegional20161128PutPermissionPolicy:
    XAmzTargetAWSWAFRegional20161128PutPermissionPolicyRouter,
  XAmzTargetAWSWAFRegional20161128TagResource: XAmzTargetAWSWAFRegional20161128TagResourceRouter,
  XAmzTargetAWSWAFRegional20161128UntagResource:
    XAmzTargetAWSWAFRegional20161128UntagResourceRouter,
  XAmzTargetAWSWAFRegional20161128UpdateByteMatchSet:
    XAmzTargetAWSWAFRegional20161128UpdateByteMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateGeoMatchSet:
    XAmzTargetAWSWAFRegional20161128UpdateGeoMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateIPSet: XAmzTargetAWSWAFRegional20161128UpdateIPSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateRateBasedRule:
    XAmzTargetAWSWAFRegional20161128UpdateRateBasedRuleRouter,
  XAmzTargetAWSWAFRegional20161128UpdateRegexMatchSet:
    XAmzTargetAWSWAFRegional20161128UpdateRegexMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateRegexPatternSet:
    XAmzTargetAWSWAFRegional20161128UpdateRegexPatternSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateRule: XAmzTargetAWSWAFRegional20161128UpdateRuleRouter,
  XAmzTargetAWSWAFRegional20161128UpdateRuleGroup:
    XAmzTargetAWSWAFRegional20161128UpdateRuleGroupRouter,
  XAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSet:
    XAmzTargetAWSWAFRegional20161128UpdateSizeConstraintSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSet:
    XAmzTargetAWSWAFRegional20161128UpdateSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAFRegional20161128UpdateWebACL: XAmzTargetAWSWAFRegional20161128UpdateWebACLRouter,
  XAmzTargetAWSWAFRegional20161128UpdateXssMatchSet:
    XAmzTargetAWSWAFRegional20161128UpdateXssMatchSetRouter,
})
