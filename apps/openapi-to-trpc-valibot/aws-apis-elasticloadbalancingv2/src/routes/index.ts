import { initTRPC } from '@trpc/server'
import { ActionAddListenerCertificatesRouter } from './action-add-listener-certificates'
import { ActionAddTagsRouter } from './action-add-tags'
import { ActionCreateListenerRouter } from './action-create-listener'
import { ActionCreateLoadBalancerRouter } from './action-create-load-balancer'
import { ActionCreateRuleRouter } from './action-create-rule'
import { ActionCreateTargetGroupRouter } from './action-create-target-group'
import { ActionDeleteListenerRouter } from './action-delete-listener'
import { ActionDeleteLoadBalancerRouter } from './action-delete-load-balancer'
import { ActionDeleteRuleRouter } from './action-delete-rule'
import { ActionDeleteTargetGroupRouter } from './action-delete-target-group'
import { ActionDeregisterTargetsRouter } from './action-deregister-targets'
import { ActionDescribeAccountLimitsRouter } from './action-describe-account-limits'
import { ActionDescribeListenerCertificatesRouter } from './action-describe-listener-certificates'
import { ActionDescribeListenersRouter } from './action-describe-listeners'
import { ActionDescribeLoadBalancerAttributesRouter } from './action-describe-load-balancer-attributes'
import { ActionDescribeLoadBalancersRouter } from './action-describe-load-balancers'
import { ActionDescribeRulesRouter } from './action-describe-rules'
import { ActionDescribeSSLPoliciesRouter } from './action-describe-ssl-policies'
import { ActionDescribeTagsRouter } from './action-describe-tags'
import { ActionDescribeTargetGroupAttributesRouter } from './action-describe-target-group-attributes'
import { ActionDescribeTargetGroupsRouter } from './action-describe-target-groups'
import { ActionDescribeTargetHealthRouter } from './action-describe-target-health'
import { ActionModifyListenerRouter } from './action-modify-listener'
import { ActionModifyLoadBalancerAttributesRouter } from './action-modify-load-balancer-attributes'
import { ActionModifyRuleRouter } from './action-modify-rule'
import { ActionModifyTargetGroupRouter } from './action-modify-target-group'
import { ActionModifyTargetGroupAttributesRouter } from './action-modify-target-group-attributes'
import { ActionRegisterTargetsRouter } from './action-register-targets'
import { ActionRemoveListenerCertificatesRouter } from './action-remove-listener-certificates'
import { ActionRemoveTagsRouter } from './action-remove-tags'
import { ActionSetIpAddressTypeRouter } from './action-set-ip-address-type'
import { ActionSetRulePrioritiesRouter } from './action-set-rule-priorities'
import { ActionSetSecurityGroupsRouter } from './action-set-security-groups'
import { ActionSetSubnetsRouter } from './action-set-subnets'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddListenerCertificates: ActionAddListenerCertificatesRouter,
  ActionAddTags: ActionAddTagsRouter,
  ActionCreateListener: ActionCreateListenerRouter,
  ActionCreateLoadBalancer: ActionCreateLoadBalancerRouter,
  ActionCreateRule: ActionCreateRuleRouter,
  ActionCreateTargetGroup: ActionCreateTargetGroupRouter,
  ActionDeleteListener: ActionDeleteListenerRouter,
  ActionDeleteLoadBalancer: ActionDeleteLoadBalancerRouter,
  ActionDeleteRule: ActionDeleteRuleRouter,
  ActionDeleteTargetGroup: ActionDeleteTargetGroupRouter,
  ActionDeregisterTargets: ActionDeregisterTargetsRouter,
  ActionDescribeAccountLimits: ActionDescribeAccountLimitsRouter,
  ActionDescribeListenerCertificates: ActionDescribeListenerCertificatesRouter,
  ActionDescribeListeners: ActionDescribeListenersRouter,
  ActionDescribeLoadBalancerAttributes: ActionDescribeLoadBalancerAttributesRouter,
  ActionDescribeLoadBalancers: ActionDescribeLoadBalancersRouter,
  ActionDescribeRules: ActionDescribeRulesRouter,
  ActionDescribeSSLPolicies: ActionDescribeSSLPoliciesRouter,
  ActionDescribeTags: ActionDescribeTagsRouter,
  ActionDescribeTargetGroupAttributes: ActionDescribeTargetGroupAttributesRouter,
  ActionDescribeTargetGroups: ActionDescribeTargetGroupsRouter,
  ActionDescribeTargetHealth: ActionDescribeTargetHealthRouter,
  ActionModifyListener: ActionModifyListenerRouter,
  ActionModifyLoadBalancerAttributes: ActionModifyLoadBalancerAttributesRouter,
  ActionModifyRule: ActionModifyRuleRouter,
  ActionModifyTargetGroup: ActionModifyTargetGroupRouter,
  ActionModifyTargetGroupAttributes: ActionModifyTargetGroupAttributesRouter,
  ActionRegisterTargets: ActionRegisterTargetsRouter,
  ActionRemoveListenerCertificates: ActionRemoveListenerCertificatesRouter,
  ActionRemoveTags: ActionRemoveTagsRouter,
  ActionSetIpAddressType: ActionSetIpAddressTypeRouter,
  ActionSetRulePriorities: ActionSetRulePrioritiesRouter,
  ActionSetSecurityGroups: ActionSetSecurityGroupsRouter,
  ActionSetSubnets: ActionSetSubnetsRouter,
})
