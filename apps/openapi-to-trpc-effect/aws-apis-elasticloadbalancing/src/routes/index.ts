import { initTRPC } from '@trpc/server'
import { ActionAddTagsRouter } from './action-add-tags'
import { ActionApplySecurityGroupsToLoadBalancerRouter } from './action-apply-security-groups-to-load-balancer'
import { ActionAttachLoadBalancerToSubnetsRouter } from './action-attach-load-balancer-to-subnets'
import { ActionConfigureHealthCheckRouter } from './action-configure-health-check'
import { ActionCreateAppCookieStickinessPolicyRouter } from './action-create-app-cookie-stickiness-policy'
import { ActionCreateLBCookieStickinessPolicyRouter } from './action-create-lb-cookie-stickiness-policy'
import { ActionCreateLoadBalancerRouter } from './action-create-load-balancer'
import { ActionCreateLoadBalancerListenersRouter } from './action-create-load-balancer-listeners'
import { ActionCreateLoadBalancerPolicyRouter } from './action-create-load-balancer-policy'
import { ActionDeleteLoadBalancerRouter } from './action-delete-load-balancer'
import { ActionDeleteLoadBalancerListenersRouter } from './action-delete-load-balancer-listeners'
import { ActionDeleteLoadBalancerPolicyRouter } from './action-delete-load-balancer-policy'
import { ActionDeregisterInstancesFromLoadBalancerRouter } from './action-deregister-instances-from-load-balancer'
import { ActionDescribeAccountLimitsRouter } from './action-describe-account-limits'
import { ActionDescribeInstanceHealthRouter } from './action-describe-instance-health'
import { ActionDescribeLoadBalancerAttributesRouter } from './action-describe-load-balancer-attributes'
import { ActionDescribeLoadBalancerPoliciesRouter } from './action-describe-load-balancer-policies'
import { ActionDescribeLoadBalancerPolicyTypesRouter } from './action-describe-load-balancer-policy-types'
import { ActionDescribeLoadBalancersRouter } from './action-describe-load-balancers'
import { ActionDescribeTagsRouter } from './action-describe-tags'
import { ActionDetachLoadBalancerFromSubnetsRouter } from './action-detach-load-balancer-from-subnets'
import { ActionDisableAvailabilityZonesForLoadBalancerRouter } from './action-disable-availability-zones-for-load-balancer'
import { ActionEnableAvailabilityZonesForLoadBalancerRouter } from './action-enable-availability-zones-for-load-balancer'
import { ActionModifyLoadBalancerAttributesRouter } from './action-modify-load-balancer-attributes'
import { ActionRegisterInstancesWithLoadBalancerRouter } from './action-register-instances-with-load-balancer'
import { ActionRemoveTagsRouter } from './action-remove-tags'
import { ActionSetLoadBalancerListenerSSLCertificateRouter } from './action-set-load-balancer-listener-ssl-certificate'
import { ActionSetLoadBalancerPoliciesForBackendServerRouter } from './action-set-load-balancer-policies-for-backend-server'
import { ActionSetLoadBalancerPoliciesOfListenerRouter } from './action-set-load-balancer-policies-of-listener'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionAddTags: ActionAddTagsRouter,
  ActionApplySecurityGroupsToLoadBalancer: ActionApplySecurityGroupsToLoadBalancerRouter,
  ActionAttachLoadBalancerToSubnets: ActionAttachLoadBalancerToSubnetsRouter,
  ActionConfigureHealthCheck: ActionConfigureHealthCheckRouter,
  ActionCreateAppCookieStickinessPolicy: ActionCreateAppCookieStickinessPolicyRouter,
  ActionCreateLBCookieStickinessPolicy: ActionCreateLBCookieStickinessPolicyRouter,
  ActionCreateLoadBalancer: ActionCreateLoadBalancerRouter,
  ActionCreateLoadBalancerListeners: ActionCreateLoadBalancerListenersRouter,
  ActionCreateLoadBalancerPolicy: ActionCreateLoadBalancerPolicyRouter,
  ActionDeleteLoadBalancer: ActionDeleteLoadBalancerRouter,
  ActionDeleteLoadBalancerListeners: ActionDeleteLoadBalancerListenersRouter,
  ActionDeleteLoadBalancerPolicy: ActionDeleteLoadBalancerPolicyRouter,
  ActionDeregisterInstancesFromLoadBalancer: ActionDeregisterInstancesFromLoadBalancerRouter,
  ActionDescribeAccountLimits: ActionDescribeAccountLimitsRouter,
  ActionDescribeInstanceHealth: ActionDescribeInstanceHealthRouter,
  ActionDescribeLoadBalancerAttributes: ActionDescribeLoadBalancerAttributesRouter,
  ActionDescribeLoadBalancerPolicies: ActionDescribeLoadBalancerPoliciesRouter,
  ActionDescribeLoadBalancerPolicyTypes: ActionDescribeLoadBalancerPolicyTypesRouter,
  ActionDescribeLoadBalancers: ActionDescribeLoadBalancersRouter,
  ActionDescribeTags: ActionDescribeTagsRouter,
  ActionDetachLoadBalancerFromSubnets: ActionDetachLoadBalancerFromSubnetsRouter,
  ActionDisableAvailabilityZonesForLoadBalancer:
    ActionDisableAvailabilityZonesForLoadBalancerRouter,
  ActionEnableAvailabilityZonesForLoadBalancer: ActionEnableAvailabilityZonesForLoadBalancerRouter,
  ActionModifyLoadBalancerAttributes: ActionModifyLoadBalancerAttributesRouter,
  ActionRegisterInstancesWithLoadBalancer: ActionRegisterInstancesWithLoadBalancerRouter,
  ActionRemoveTags: ActionRemoveTagsRouter,
  ActionSetLoadBalancerListenerSSLCertificate: ActionSetLoadBalancerListenerSSLCertificateRouter,
  ActionSetLoadBalancerPoliciesForBackendServer:
    ActionSetLoadBalancerPoliciesForBackendServerRouter,
  ActionSetLoadBalancerPoliciesOfListener: ActionSetLoadBalancerPoliciesOfListenerRouter,
})
