import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSOrganizationsV20161128AcceptHandshakeRouter } from './x-amz-target-aws-organizations-v20161128-accept-handshake'
import { XAmzTargetAWSOrganizationsV20161128AttachPolicyRouter } from './x-amz-target-aws-organizations-v20161128-attach-policy'
import { XAmzTargetAWSOrganizationsV20161128CancelHandshakeRouter } from './x-amz-target-aws-organizations-v20161128-cancel-handshake'
import { XAmzTargetAWSOrganizationsV20161128CloseAccountRouter } from './x-amz-target-aws-organizations-v20161128-close-account'
import { XAmzTargetAWSOrganizationsV20161128CreateAccountRouter } from './x-amz-target-aws-organizations-v20161128-create-account'
import { XAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountRouter } from './x-amz-target-aws-organizations-v20161128-create-gov-cloud-account'
import { XAmzTargetAWSOrganizationsV20161128CreateOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-create-organization'
import { XAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitRouter } from './x-amz-target-aws-organizations-v20161128-create-organizational-unit'
import { XAmzTargetAWSOrganizationsV20161128CreatePolicyRouter } from './x-amz-target-aws-organizations-v20161128-create-policy'
import { XAmzTargetAWSOrganizationsV20161128DeclineHandshakeRouter } from './x-amz-target-aws-organizations-v20161128-decline-handshake'
import { XAmzTargetAWSOrganizationsV20161128DeleteOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-delete-organization'
import { XAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitRouter } from './x-amz-target-aws-organizations-v20161128-delete-organizational-unit'
import { XAmzTargetAWSOrganizationsV20161128DeletePolicyRouter } from './x-amz-target-aws-organizations-v20161128-delete-policy'
import { XAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyRouter } from './x-amz-target-aws-organizations-v20161128-delete-resource-policy'
import { XAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorRouter } from './x-amz-target-aws-organizations-v20161128-deregister-delegated-administrator'
import { XAmzTargetAWSOrganizationsV20161128DescribeAccountRouter } from './x-amz-target-aws-organizations-v20161128-describe-account'
import { XAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusRouter } from './x-amz-target-aws-organizations-v20161128-describe-create-account-status'
import { XAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyRouter } from './x-amz-target-aws-organizations-v20161128-describe-effective-policy'
import { XAmzTargetAWSOrganizationsV20161128DescribeHandshakeRouter } from './x-amz-target-aws-organizations-v20161128-describe-handshake'
import { XAmzTargetAWSOrganizationsV20161128DescribeOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-describe-organization'
import { XAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitRouter } from './x-amz-target-aws-organizations-v20161128-describe-organizational-unit'
import { XAmzTargetAWSOrganizationsV20161128DescribePolicyRouter } from './x-amz-target-aws-organizations-v20161128-describe-policy'
import { XAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyRouter } from './x-amz-target-aws-organizations-v20161128-describe-resource-policy'
import { XAmzTargetAWSOrganizationsV20161128DetachPolicyRouter } from './x-amz-target-aws-organizations-v20161128-detach-policy'
import { XAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessRouter } from './x-amz-target-aws-organizations-v20161128-disable-aws-service-access'
import { XAmzTargetAWSOrganizationsV20161128DisablePolicyTypeRouter } from './x-amz-target-aws-organizations-v20161128-disable-policy-type'
import { XAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessRouter } from './x-amz-target-aws-organizations-v20161128-enable-aws-service-access'
import { XAmzTargetAWSOrganizationsV20161128EnableAllFeaturesRouter } from './x-amz-target-aws-organizations-v20161128-enable-all-features'
import { XAmzTargetAWSOrganizationsV20161128EnablePolicyTypeRouter } from './x-amz-target-aws-organizations-v20161128-enable-policy-type'
import { XAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-invite-account-to-organization'
import { XAmzTargetAWSOrganizationsV20161128LeaveOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-leave-organization'
import { XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-list-aws-service-access-for-organization'
import { XAmzTargetAWSOrganizationsV20161128ListAccountsRouter } from './x-amz-target-aws-organizations-v20161128-list-accounts'
import { XAmzTargetAWSOrganizationsV20161128ListAccountsForParentRouter } from './x-amz-target-aws-organizations-v20161128-list-accounts-for-parent'
import { XAmzTargetAWSOrganizationsV20161128ListChildrenRouter } from './x-amz-target-aws-organizations-v20161128-list-children'
import { XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusRouter } from './x-amz-target-aws-organizations-v20161128-list-create-account-status'
import { XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsRouter } from './x-amz-target-aws-organizations-v20161128-list-delegated-administrators'
import { XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountRouter } from './x-amz-target-aws-organizations-v20161128-list-delegated-services-for-account'
import { XAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountRouter } from './x-amz-target-aws-organizations-v20161128-list-handshakes-for-account'
import { XAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-list-handshakes-for-organization'
import { XAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentRouter } from './x-amz-target-aws-organizations-v20161128-list-organizational-units-for-parent'
import { XAmzTargetAWSOrganizationsV20161128ListParentsRouter } from './x-amz-target-aws-organizations-v20161128-list-parents'
import { XAmzTargetAWSOrganizationsV20161128ListPoliciesRouter } from './x-amz-target-aws-organizations-v20161128-list-policies'
import { XAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetRouter } from './x-amz-target-aws-organizations-v20161128-list-policies-for-target'
import { XAmzTargetAWSOrganizationsV20161128ListRootsRouter } from './x-amz-target-aws-organizations-v20161128-list-roots'
import { XAmzTargetAWSOrganizationsV20161128ListTagsForResourceRouter } from './x-amz-target-aws-organizations-v20161128-list-tags-for-resource'
import { XAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyRouter } from './x-amz-target-aws-organizations-v20161128-list-targets-for-policy'
import { XAmzTargetAWSOrganizationsV20161128MoveAccountRouter } from './x-amz-target-aws-organizations-v20161128-move-account'
import { XAmzTargetAWSOrganizationsV20161128PutResourcePolicyRouter } from './x-amz-target-aws-organizations-v20161128-put-resource-policy'
import { XAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorRouter } from './x-amz-target-aws-organizations-v20161128-register-delegated-administrator'
import { XAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationRouter } from './x-amz-target-aws-organizations-v20161128-remove-account-from-organization'
import { XAmzTargetAWSOrganizationsV20161128TagResourceRouter } from './x-amz-target-aws-organizations-v20161128-tag-resource'
import { XAmzTargetAWSOrganizationsV20161128UntagResourceRouter } from './x-amz-target-aws-organizations-v20161128-untag-resource'
import { XAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitRouter } from './x-amz-target-aws-organizations-v20161128-update-organizational-unit'
import { XAmzTargetAWSOrganizationsV20161128UpdatePolicyRouter } from './x-amz-target-aws-organizations-v20161128-update-policy'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSOrganizationsV20161128AcceptHandshake:
    XAmzTargetAWSOrganizationsV20161128AcceptHandshakeRouter,
  XAmzTargetAWSOrganizationsV20161128AttachPolicy:
    XAmzTargetAWSOrganizationsV20161128AttachPolicyRouter,
  XAmzTargetAWSOrganizationsV20161128CancelHandshake:
    XAmzTargetAWSOrganizationsV20161128CancelHandshakeRouter,
  XAmzTargetAWSOrganizationsV20161128CloseAccount:
    XAmzTargetAWSOrganizationsV20161128CloseAccountRouter,
  XAmzTargetAWSOrganizationsV20161128CreateAccount:
    XAmzTargetAWSOrganizationsV20161128CreateAccountRouter,
  XAmzTargetAWSOrganizationsV20161128CreateGovCloudAccount:
    XAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountRouter,
  XAmzTargetAWSOrganizationsV20161128CreateOrganization:
    XAmzTargetAWSOrganizationsV20161128CreateOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnit:
    XAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitRouter,
  XAmzTargetAWSOrganizationsV20161128CreatePolicy:
    XAmzTargetAWSOrganizationsV20161128CreatePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DeclineHandshake:
    XAmzTargetAWSOrganizationsV20161128DeclineHandshakeRouter,
  XAmzTargetAWSOrganizationsV20161128DeleteOrganization:
    XAmzTargetAWSOrganizationsV20161128DeleteOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit:
    XAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitRouter,
  XAmzTargetAWSOrganizationsV20161128DeletePolicy:
    XAmzTargetAWSOrganizationsV20161128DeletePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DeleteResourcePolicy:
    XAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministrator:
    XAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeAccount:
    XAmzTargetAWSOrganizationsV20161128DescribeAccountRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus:
    XAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicy:
    XAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeHandshake:
    XAmzTargetAWSOrganizationsV20161128DescribeHandshakeRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeOrganization:
    XAmzTargetAWSOrganizationsV20161128DescribeOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit:
    XAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitRouter,
  XAmzTargetAWSOrganizationsV20161128DescribePolicy:
    XAmzTargetAWSOrganizationsV20161128DescribePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy:
    XAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DetachPolicy:
    XAmzTargetAWSOrganizationsV20161128DetachPolicyRouter,
  XAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccess:
    XAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessRouter,
  XAmzTargetAWSOrganizationsV20161128DisablePolicyType:
    XAmzTargetAWSOrganizationsV20161128DisablePolicyTypeRouter,
  XAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccess:
    XAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessRouter,
  XAmzTargetAWSOrganizationsV20161128EnableAllFeatures:
    XAmzTargetAWSOrganizationsV20161128EnableAllFeaturesRouter,
  XAmzTargetAWSOrganizationsV20161128EnablePolicyType:
    XAmzTargetAWSOrganizationsV20161128EnablePolicyTypeRouter,
  XAmzTargetAWSOrganizationsV20161128InviteAccountToOrganization:
    XAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128LeaveOrganization:
    XAmzTargetAWSOrganizationsV20161128LeaveOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization:
    XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128ListAccounts:
    XAmzTargetAWSOrganizationsV20161128ListAccountsRouter,
  XAmzTargetAWSOrganizationsV20161128ListAccountsForParent:
    XAmzTargetAWSOrganizationsV20161128ListAccountsForParentRouter,
  XAmzTargetAWSOrganizationsV20161128ListChildren:
    XAmzTargetAWSOrganizationsV20161128ListChildrenRouter,
  XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus:
    XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusRouter,
  XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators:
    XAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsRouter,
  XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount:
    XAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountRouter,
  XAmzTargetAWSOrganizationsV20161128ListHandshakesForAccount:
    XAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountRouter,
  XAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganization:
    XAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParent:
    XAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentRouter,
  XAmzTargetAWSOrganizationsV20161128ListParents:
    XAmzTargetAWSOrganizationsV20161128ListParentsRouter,
  XAmzTargetAWSOrganizationsV20161128ListPolicies:
    XAmzTargetAWSOrganizationsV20161128ListPoliciesRouter,
  XAmzTargetAWSOrganizationsV20161128ListPoliciesForTarget:
    XAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetRouter,
  XAmzTargetAWSOrganizationsV20161128ListRoots: XAmzTargetAWSOrganizationsV20161128ListRootsRouter,
  XAmzTargetAWSOrganizationsV20161128ListTagsForResource:
    XAmzTargetAWSOrganizationsV20161128ListTagsForResourceRouter,
  XAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy:
    XAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyRouter,
  XAmzTargetAWSOrganizationsV20161128MoveAccount:
    XAmzTargetAWSOrganizationsV20161128MoveAccountRouter,
  XAmzTargetAWSOrganizationsV20161128PutResourcePolicy:
    XAmzTargetAWSOrganizationsV20161128PutResourcePolicyRouter,
  XAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator:
    XAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorRouter,
  XAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganization:
    XAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationRouter,
  XAmzTargetAWSOrganizationsV20161128TagResource:
    XAmzTargetAWSOrganizationsV20161128TagResourceRouter,
  XAmzTargetAWSOrganizationsV20161128UntagResource:
    XAmzTargetAWSOrganizationsV20161128UntagResourceRouter,
  XAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit:
    XAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitRouter,
  XAmzTargetAWSOrganizationsV20161128UpdatePolicy:
    XAmzTargetAWSOrganizationsV20161128UpdatePolicyRouter,
})
