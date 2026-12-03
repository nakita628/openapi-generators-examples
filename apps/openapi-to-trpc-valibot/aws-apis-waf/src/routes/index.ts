import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSWAF20150824CreateByteMatchSetRouter } from './x-amz-target-awswaf20150824-create-byte-match-set'
import { XAmzTargetAWSWAF20150824CreateGeoMatchSetRouter } from './x-amz-target-awswaf20150824-create-geo-match-set'
import { XAmzTargetAWSWAF20150824CreateIPSetRouter } from './x-amz-target-awswaf20150824-create-ip-set'
import { XAmzTargetAWSWAF20150824CreateRateBasedRuleRouter } from './x-amz-target-awswaf20150824-create-rate-based-rule'
import { XAmzTargetAWSWAF20150824CreateRegexMatchSetRouter } from './x-amz-target-awswaf20150824-create-regex-match-set'
import { XAmzTargetAWSWAF20150824CreateRegexPatternSetRouter } from './x-amz-target-awswaf20150824-create-regex-pattern-set'
import { XAmzTargetAWSWAF20150824CreateRuleRouter } from './x-amz-target-awswaf20150824-create-rule'
import { XAmzTargetAWSWAF20150824CreateRuleGroupRouter } from './x-amz-target-awswaf20150824-create-rule-group'
import { XAmzTargetAWSWAF20150824CreateSizeConstraintSetRouter } from './x-amz-target-awswaf20150824-create-size-constraint-set'
import { XAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetRouter } from './x-amz-target-awswaf20150824-create-sql-injection-match-set'
import { XAmzTargetAWSWAF20150824CreateWebACLRouter } from './x-amz-target-awswaf20150824-create-web-acl'
import { XAmzTargetAWSWAF20150824CreateWebACLMigrationStackRouter } from './x-amz-target-awswaf20150824-create-web-acl-migration-stack'
import { XAmzTargetAWSWAF20150824CreateXssMatchSetRouter } from './x-amz-target-awswaf20150824-create-xss-match-set'
import { XAmzTargetAWSWAF20150824DeleteByteMatchSetRouter } from './x-amz-target-awswaf20150824-delete-byte-match-set'
import { XAmzTargetAWSWAF20150824DeleteGeoMatchSetRouter } from './x-amz-target-awswaf20150824-delete-geo-match-set'
import { XAmzTargetAWSWAF20150824DeleteIPSetRouter } from './x-amz-target-awswaf20150824-delete-ip-set'
import { XAmzTargetAWSWAF20150824DeleteLoggingConfigurationRouter } from './x-amz-target-awswaf20150824-delete-logging-configuration'
import { XAmzTargetAWSWAF20150824DeletePermissionPolicyRouter } from './x-amz-target-awswaf20150824-delete-permission-policy'
import { XAmzTargetAWSWAF20150824DeleteRateBasedRuleRouter } from './x-amz-target-awswaf20150824-delete-rate-based-rule'
import { XAmzTargetAWSWAF20150824DeleteRegexMatchSetRouter } from './x-amz-target-awswaf20150824-delete-regex-match-set'
import { XAmzTargetAWSWAF20150824DeleteRegexPatternSetRouter } from './x-amz-target-awswaf20150824-delete-regex-pattern-set'
import { XAmzTargetAWSWAF20150824DeleteRuleRouter } from './x-amz-target-awswaf20150824-delete-rule'
import { XAmzTargetAWSWAF20150824DeleteRuleGroupRouter } from './x-amz-target-awswaf20150824-delete-rule-group'
import { XAmzTargetAWSWAF20150824DeleteSizeConstraintSetRouter } from './x-amz-target-awswaf20150824-delete-size-constraint-set'
import { XAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetRouter } from './x-amz-target-awswaf20150824-delete-sql-injection-match-set'
import { XAmzTargetAWSWAF20150824DeleteWebACLRouter } from './x-amz-target-awswaf20150824-delete-web-acl'
import { XAmzTargetAWSWAF20150824DeleteXssMatchSetRouter } from './x-amz-target-awswaf20150824-delete-xss-match-set'
import { XAmzTargetAWSWAF20150824GetByteMatchSetRouter } from './x-amz-target-awswaf20150824-get-byte-match-set'
import { XAmzTargetAWSWAF20150824GetChangeTokenRouter } from './x-amz-target-awswaf20150824-get-change-token'
import { XAmzTargetAWSWAF20150824GetChangeTokenStatusRouter } from './x-amz-target-awswaf20150824-get-change-token-status'
import { XAmzTargetAWSWAF20150824GetGeoMatchSetRouter } from './x-amz-target-awswaf20150824-get-geo-match-set'
import { XAmzTargetAWSWAF20150824GetIPSetRouter } from './x-amz-target-awswaf20150824-get-ip-set'
import { XAmzTargetAWSWAF20150824GetLoggingConfigurationRouter } from './x-amz-target-awswaf20150824-get-logging-configuration'
import { XAmzTargetAWSWAF20150824GetPermissionPolicyRouter } from './x-amz-target-awswaf20150824-get-permission-policy'
import { XAmzTargetAWSWAF20150824GetRateBasedRuleRouter } from './x-amz-target-awswaf20150824-get-rate-based-rule'
import { XAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysRouter } from './x-amz-target-awswaf20150824-get-rate-based-rule-managed-keys'
import { XAmzTargetAWSWAF20150824GetRegexMatchSetRouter } from './x-amz-target-awswaf20150824-get-regex-match-set'
import { XAmzTargetAWSWAF20150824GetRegexPatternSetRouter } from './x-amz-target-awswaf20150824-get-regex-pattern-set'
import { XAmzTargetAWSWAF20150824GetRuleRouter } from './x-amz-target-awswaf20150824-get-rule'
import { XAmzTargetAWSWAF20150824GetRuleGroupRouter } from './x-amz-target-awswaf20150824-get-rule-group'
import { XAmzTargetAWSWAF20150824GetSampledRequestsRouter } from './x-amz-target-awswaf20150824-get-sampled-requests'
import { XAmzTargetAWSWAF20150824GetSizeConstraintSetRouter } from './x-amz-target-awswaf20150824-get-size-constraint-set'
import { XAmzTargetAWSWAF20150824GetSqlInjectionMatchSetRouter } from './x-amz-target-awswaf20150824-get-sql-injection-match-set'
import { XAmzTargetAWSWAF20150824GetWebACLRouter } from './x-amz-target-awswaf20150824-get-web-acl'
import { XAmzTargetAWSWAF20150824GetXssMatchSetRouter } from './x-amz-target-awswaf20150824-get-xss-match-set'
import { XAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupRouter } from './x-amz-target-awswaf20150824-list-activated-rules-in-rule-group'
import { XAmzTargetAWSWAF20150824ListByteMatchSetsRouter } from './x-amz-target-awswaf20150824-list-byte-match-sets'
import { XAmzTargetAWSWAF20150824ListGeoMatchSetsRouter } from './x-amz-target-awswaf20150824-list-geo-match-sets'
import { XAmzTargetAWSWAF20150824ListIPSetsRouter } from './x-amz-target-awswaf20150824-list-ip-sets'
import { XAmzTargetAWSWAF20150824ListLoggingConfigurationsRouter } from './x-amz-target-awswaf20150824-list-logging-configurations'
import { XAmzTargetAWSWAF20150824ListRateBasedRulesRouter } from './x-amz-target-awswaf20150824-list-rate-based-rules'
import { XAmzTargetAWSWAF20150824ListRegexMatchSetsRouter } from './x-amz-target-awswaf20150824-list-regex-match-sets'
import { XAmzTargetAWSWAF20150824ListRegexPatternSetsRouter } from './x-amz-target-awswaf20150824-list-regex-pattern-sets'
import { XAmzTargetAWSWAF20150824ListRuleGroupsRouter } from './x-amz-target-awswaf20150824-list-rule-groups'
import { XAmzTargetAWSWAF20150824ListRulesRouter } from './x-amz-target-awswaf20150824-list-rules'
import { XAmzTargetAWSWAF20150824ListSizeConstraintSetsRouter } from './x-amz-target-awswaf20150824-list-size-constraint-sets'
import { XAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsRouter } from './x-amz-target-awswaf20150824-list-sql-injection-match-sets'
import { XAmzTargetAWSWAF20150824ListSubscribedRuleGroupsRouter } from './x-amz-target-awswaf20150824-list-subscribed-rule-groups'
import { XAmzTargetAWSWAF20150824ListTagsForResourceRouter } from './x-amz-target-awswaf20150824-list-tags-for-resource'
import { XAmzTargetAWSWAF20150824ListWebACLsRouter } from './x-amz-target-awswaf20150824-list-web-ac-ls'
import { XAmzTargetAWSWAF20150824ListXssMatchSetsRouter } from './x-amz-target-awswaf20150824-list-xss-match-sets'
import { XAmzTargetAWSWAF20150824PutLoggingConfigurationRouter } from './x-amz-target-awswaf20150824-put-logging-configuration'
import { XAmzTargetAWSWAF20150824PutPermissionPolicyRouter } from './x-amz-target-awswaf20150824-put-permission-policy'
import { XAmzTargetAWSWAF20150824TagResourceRouter } from './x-amz-target-awswaf20150824-tag-resource'
import { XAmzTargetAWSWAF20150824UntagResourceRouter } from './x-amz-target-awswaf20150824-untag-resource'
import { XAmzTargetAWSWAF20150824UpdateByteMatchSetRouter } from './x-amz-target-awswaf20150824-update-byte-match-set'
import { XAmzTargetAWSWAF20150824UpdateGeoMatchSetRouter } from './x-amz-target-awswaf20150824-update-geo-match-set'
import { XAmzTargetAWSWAF20150824UpdateIPSetRouter } from './x-amz-target-awswaf20150824-update-ip-set'
import { XAmzTargetAWSWAF20150824UpdateRateBasedRuleRouter } from './x-amz-target-awswaf20150824-update-rate-based-rule'
import { XAmzTargetAWSWAF20150824UpdateRegexMatchSetRouter } from './x-amz-target-awswaf20150824-update-regex-match-set'
import { XAmzTargetAWSWAF20150824UpdateRegexPatternSetRouter } from './x-amz-target-awswaf20150824-update-regex-pattern-set'
import { XAmzTargetAWSWAF20150824UpdateRuleRouter } from './x-amz-target-awswaf20150824-update-rule'
import { XAmzTargetAWSWAF20150824UpdateRuleGroupRouter } from './x-amz-target-awswaf20150824-update-rule-group'
import { XAmzTargetAWSWAF20150824UpdateSizeConstraintSetRouter } from './x-amz-target-awswaf20150824-update-size-constraint-set'
import { XAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetRouter } from './x-amz-target-awswaf20150824-update-sql-injection-match-set'
import { XAmzTargetAWSWAF20150824UpdateWebACLRouter } from './x-amz-target-awswaf20150824-update-web-acl'
import { XAmzTargetAWSWAF20150824UpdateXssMatchSetRouter } from './x-amz-target-awswaf20150824-update-xss-match-set'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSWAF20150824CreateByteMatchSet: XAmzTargetAWSWAF20150824CreateByteMatchSetRouter,
  XAmzTargetAWSWAF20150824CreateGeoMatchSet: XAmzTargetAWSWAF20150824CreateGeoMatchSetRouter,
  XAmzTargetAWSWAF20150824CreateIPSet: XAmzTargetAWSWAF20150824CreateIPSetRouter,
  XAmzTargetAWSWAF20150824CreateRateBasedRule: XAmzTargetAWSWAF20150824CreateRateBasedRuleRouter,
  XAmzTargetAWSWAF20150824CreateRegexMatchSet: XAmzTargetAWSWAF20150824CreateRegexMatchSetRouter,
  XAmzTargetAWSWAF20150824CreateRegexPatternSet:
    XAmzTargetAWSWAF20150824CreateRegexPatternSetRouter,
  XAmzTargetAWSWAF20150824CreateRule: XAmzTargetAWSWAF20150824CreateRuleRouter,
  XAmzTargetAWSWAF20150824CreateRuleGroup: XAmzTargetAWSWAF20150824CreateRuleGroupRouter,
  XAmzTargetAWSWAF20150824CreateSizeConstraintSet:
    XAmzTargetAWSWAF20150824CreateSizeConstraintSetRouter,
  XAmzTargetAWSWAF20150824CreateSqlInjectionMatchSet:
    XAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAF20150824CreateWebACL: XAmzTargetAWSWAF20150824CreateWebACLRouter,
  XAmzTargetAWSWAF20150824CreateWebACLMigrationStack:
    XAmzTargetAWSWAF20150824CreateWebACLMigrationStackRouter,
  XAmzTargetAWSWAF20150824CreateXssMatchSet: XAmzTargetAWSWAF20150824CreateXssMatchSetRouter,
  XAmzTargetAWSWAF20150824DeleteByteMatchSet: XAmzTargetAWSWAF20150824DeleteByteMatchSetRouter,
  XAmzTargetAWSWAF20150824DeleteGeoMatchSet: XAmzTargetAWSWAF20150824DeleteGeoMatchSetRouter,
  XAmzTargetAWSWAF20150824DeleteIPSet: XAmzTargetAWSWAF20150824DeleteIPSetRouter,
  XAmzTargetAWSWAF20150824DeleteLoggingConfiguration:
    XAmzTargetAWSWAF20150824DeleteLoggingConfigurationRouter,
  XAmzTargetAWSWAF20150824DeletePermissionPolicy:
    XAmzTargetAWSWAF20150824DeletePermissionPolicyRouter,
  XAmzTargetAWSWAF20150824DeleteRateBasedRule: XAmzTargetAWSWAF20150824DeleteRateBasedRuleRouter,
  XAmzTargetAWSWAF20150824DeleteRegexMatchSet: XAmzTargetAWSWAF20150824DeleteRegexMatchSetRouter,
  XAmzTargetAWSWAF20150824DeleteRegexPatternSet:
    XAmzTargetAWSWAF20150824DeleteRegexPatternSetRouter,
  XAmzTargetAWSWAF20150824DeleteRule: XAmzTargetAWSWAF20150824DeleteRuleRouter,
  XAmzTargetAWSWAF20150824DeleteRuleGroup: XAmzTargetAWSWAF20150824DeleteRuleGroupRouter,
  XAmzTargetAWSWAF20150824DeleteSizeConstraintSet:
    XAmzTargetAWSWAF20150824DeleteSizeConstraintSetRouter,
  XAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSet:
    XAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAF20150824DeleteWebACL: XAmzTargetAWSWAF20150824DeleteWebACLRouter,
  XAmzTargetAWSWAF20150824DeleteXssMatchSet: XAmzTargetAWSWAF20150824DeleteXssMatchSetRouter,
  XAmzTargetAWSWAF20150824GetByteMatchSet: XAmzTargetAWSWAF20150824GetByteMatchSetRouter,
  XAmzTargetAWSWAF20150824GetChangeToken: XAmzTargetAWSWAF20150824GetChangeTokenRouter,
  XAmzTargetAWSWAF20150824GetChangeTokenStatus: XAmzTargetAWSWAF20150824GetChangeTokenStatusRouter,
  XAmzTargetAWSWAF20150824GetGeoMatchSet: XAmzTargetAWSWAF20150824GetGeoMatchSetRouter,
  XAmzTargetAWSWAF20150824GetIPSet: XAmzTargetAWSWAF20150824GetIPSetRouter,
  XAmzTargetAWSWAF20150824GetLoggingConfiguration:
    XAmzTargetAWSWAF20150824GetLoggingConfigurationRouter,
  XAmzTargetAWSWAF20150824GetPermissionPolicy: XAmzTargetAWSWAF20150824GetPermissionPolicyRouter,
  XAmzTargetAWSWAF20150824GetRateBasedRule: XAmzTargetAWSWAF20150824GetRateBasedRuleRouter,
  XAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeys:
    XAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysRouter,
  XAmzTargetAWSWAF20150824GetRegexMatchSet: XAmzTargetAWSWAF20150824GetRegexMatchSetRouter,
  XAmzTargetAWSWAF20150824GetRegexPatternSet: XAmzTargetAWSWAF20150824GetRegexPatternSetRouter,
  XAmzTargetAWSWAF20150824GetRule: XAmzTargetAWSWAF20150824GetRuleRouter,
  XAmzTargetAWSWAF20150824GetRuleGroup: XAmzTargetAWSWAF20150824GetRuleGroupRouter,
  XAmzTargetAWSWAF20150824GetSampledRequests: XAmzTargetAWSWAF20150824GetSampledRequestsRouter,
  XAmzTargetAWSWAF20150824GetSizeConstraintSet: XAmzTargetAWSWAF20150824GetSizeConstraintSetRouter,
  XAmzTargetAWSWAF20150824GetSqlInjectionMatchSet:
    XAmzTargetAWSWAF20150824GetSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAF20150824GetWebACL: XAmzTargetAWSWAF20150824GetWebACLRouter,
  XAmzTargetAWSWAF20150824GetXssMatchSet: XAmzTargetAWSWAF20150824GetXssMatchSetRouter,
  XAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup:
    XAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupRouter,
  XAmzTargetAWSWAF20150824ListByteMatchSets: XAmzTargetAWSWAF20150824ListByteMatchSetsRouter,
  XAmzTargetAWSWAF20150824ListGeoMatchSets: XAmzTargetAWSWAF20150824ListGeoMatchSetsRouter,
  XAmzTargetAWSWAF20150824ListIPSets: XAmzTargetAWSWAF20150824ListIPSetsRouter,
  XAmzTargetAWSWAF20150824ListLoggingConfigurations:
    XAmzTargetAWSWAF20150824ListLoggingConfigurationsRouter,
  XAmzTargetAWSWAF20150824ListRateBasedRules: XAmzTargetAWSWAF20150824ListRateBasedRulesRouter,
  XAmzTargetAWSWAF20150824ListRegexMatchSets: XAmzTargetAWSWAF20150824ListRegexMatchSetsRouter,
  XAmzTargetAWSWAF20150824ListRegexPatternSets: XAmzTargetAWSWAF20150824ListRegexPatternSetsRouter,
  XAmzTargetAWSWAF20150824ListRuleGroups: XAmzTargetAWSWAF20150824ListRuleGroupsRouter,
  XAmzTargetAWSWAF20150824ListRules: XAmzTargetAWSWAF20150824ListRulesRouter,
  XAmzTargetAWSWAF20150824ListSizeConstraintSets:
    XAmzTargetAWSWAF20150824ListSizeConstraintSetsRouter,
  XAmzTargetAWSWAF20150824ListSqlInjectionMatchSets:
    XAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsRouter,
  XAmzTargetAWSWAF20150824ListSubscribedRuleGroups:
    XAmzTargetAWSWAF20150824ListSubscribedRuleGroupsRouter,
  XAmzTargetAWSWAF20150824ListTagsForResource: XAmzTargetAWSWAF20150824ListTagsForResourceRouter,
  XAmzTargetAWSWAF20150824ListWebACLs: XAmzTargetAWSWAF20150824ListWebACLsRouter,
  XAmzTargetAWSWAF20150824ListXssMatchSets: XAmzTargetAWSWAF20150824ListXssMatchSetsRouter,
  XAmzTargetAWSWAF20150824PutLoggingConfiguration:
    XAmzTargetAWSWAF20150824PutLoggingConfigurationRouter,
  XAmzTargetAWSWAF20150824PutPermissionPolicy: XAmzTargetAWSWAF20150824PutPermissionPolicyRouter,
  XAmzTargetAWSWAF20150824TagResource: XAmzTargetAWSWAF20150824TagResourceRouter,
  XAmzTargetAWSWAF20150824UntagResource: XAmzTargetAWSWAF20150824UntagResourceRouter,
  XAmzTargetAWSWAF20150824UpdateByteMatchSet: XAmzTargetAWSWAF20150824UpdateByteMatchSetRouter,
  XAmzTargetAWSWAF20150824UpdateGeoMatchSet: XAmzTargetAWSWAF20150824UpdateGeoMatchSetRouter,
  XAmzTargetAWSWAF20150824UpdateIPSet: XAmzTargetAWSWAF20150824UpdateIPSetRouter,
  XAmzTargetAWSWAF20150824UpdateRateBasedRule: XAmzTargetAWSWAF20150824UpdateRateBasedRuleRouter,
  XAmzTargetAWSWAF20150824UpdateRegexMatchSet: XAmzTargetAWSWAF20150824UpdateRegexMatchSetRouter,
  XAmzTargetAWSWAF20150824UpdateRegexPatternSet:
    XAmzTargetAWSWAF20150824UpdateRegexPatternSetRouter,
  XAmzTargetAWSWAF20150824UpdateRule: XAmzTargetAWSWAF20150824UpdateRuleRouter,
  XAmzTargetAWSWAF20150824UpdateRuleGroup: XAmzTargetAWSWAF20150824UpdateRuleGroupRouter,
  XAmzTargetAWSWAF20150824UpdateSizeConstraintSet:
    XAmzTargetAWSWAF20150824UpdateSizeConstraintSetRouter,
  XAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSet:
    XAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetRouter,
  XAmzTargetAWSWAF20150824UpdateWebACL: XAmzTargetAWSWAF20150824UpdateWebACLRouter,
  XAmzTargetAWSWAF20150824UpdateXssMatchSet: XAmzTargetAWSWAF20150824UpdateXssMatchSetRouter,
})
