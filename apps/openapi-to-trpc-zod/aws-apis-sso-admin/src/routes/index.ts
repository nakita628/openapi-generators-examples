import { initTRPC } from '@trpc/server'
import { XAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetRouter } from './x-amz-target-swb-external-service-attach-customer-managed-policy-reference-to-permission-set'
import { XAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetRouter } from './x-amz-target-swb-external-service-attach-managed-policy-to-permission-set'
import { XAmzTargetSWBExternalServiceCreateAccountAssignmentRouter } from './x-amz-target-swb-external-service-create-account-assignment'
import { XAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationRouter } from './x-amz-target-swb-external-service-create-instance-access-control-attribute-configuration'
import { XAmzTargetSWBExternalServiceCreatePermissionSetRouter } from './x-amz-target-swb-external-service-create-permission-set'
import { XAmzTargetSWBExternalServiceDeleteAccountAssignmentRouter } from './x-amz-target-swb-external-service-delete-account-assignment'
import { XAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetRouter } from './x-amz-target-swb-external-service-delete-inline-policy-from-permission-set'
import { XAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationRouter } from './x-amz-target-swb-external-service-delete-instance-access-control-attribute-configuration'
import { XAmzTargetSWBExternalServiceDeletePermissionSetRouter } from './x-amz-target-swb-external-service-delete-permission-set'
import { XAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetRouter } from './x-amz-target-swb-external-service-delete-permissions-boundary-from-permission-set'
import { XAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusRouter } from './x-amz-target-swb-external-service-describe-account-assignment-creation-status'
import { XAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusRouter } from './x-amz-target-swb-external-service-describe-account-assignment-deletion-status'
import { XAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationRouter } from './x-amz-target-swb-external-service-describe-instance-access-control-attribute-configuration'
import { XAmzTargetSWBExternalServiceDescribePermissionSetRouter } from './x-amz-target-swb-external-service-describe-permission-set'
import { XAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusRouter } from './x-amz-target-swb-external-service-describe-permission-set-provisioning-status'
import { XAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetRouter } from './x-amz-target-swb-external-service-detach-customer-managed-policy-reference-from-permission-set'
import { XAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetRouter } from './x-amz-target-swb-external-service-detach-managed-policy-from-permission-set'
import { XAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetRouter } from './x-amz-target-swb-external-service-get-inline-policy-for-permission-set'
import { XAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetRouter } from './x-amz-target-swb-external-service-get-permissions-boundary-for-permission-set'
import { XAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusRouter } from './x-amz-target-swb-external-service-list-account-assignment-creation-status'
import { XAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusRouter } from './x-amz-target-swb-external-service-list-account-assignment-deletion-status'
import { XAmzTargetSWBExternalServiceListAccountAssignmentsRouter } from './x-amz-target-swb-external-service-list-account-assignments'
import { XAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetRouter } from './x-amz-target-swb-external-service-list-accounts-for-provisioned-permission-set'
import { XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetRouter } from './x-amz-target-swb-external-service-list-customer-managed-policy-references-in-permission-set'
import { XAmzTargetSWBExternalServiceListInstancesRouter } from './x-amz-target-swb-external-service-list-instances'
import { XAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetRouter } from './x-amz-target-swb-external-service-list-managed-policies-in-permission-set'
import { XAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusRouter } from './x-amz-target-swb-external-service-list-permission-set-provisioning-status'
import { XAmzTargetSWBExternalServiceListPermissionSetsRouter } from './x-amz-target-swb-external-service-list-permission-sets'
import { XAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountRouter } from './x-amz-target-swb-external-service-list-permission-sets-provisioned-to-account'
import { XAmzTargetSWBExternalServiceListTagsForResourceRouter } from './x-amz-target-swb-external-service-list-tags-for-resource'
import { XAmzTargetSWBExternalServiceProvisionPermissionSetRouter } from './x-amz-target-swb-external-service-provision-permission-set'
import { XAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetRouter } from './x-amz-target-swb-external-service-put-inline-policy-to-permission-set'
import { XAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetRouter } from './x-amz-target-swb-external-service-put-permissions-boundary-to-permission-set'
import { XAmzTargetSWBExternalServiceTagResourceRouter } from './x-amz-target-swb-external-service-tag-resource'
import { XAmzTargetSWBExternalServiceUntagResourceRouter } from './x-amz-target-swb-external-service-untag-resource'
import { XAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationRouter } from './x-amz-target-swb-external-service-update-instance-access-control-attribute-configuration'
import { XAmzTargetSWBExternalServiceUpdatePermissionSetRouter } from './x-amz-target-swb-external-service-update-permission-set'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet:
    XAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetRouter,
  XAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet:
    XAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetRouter,
  XAmzTargetSWBExternalServiceCreateAccountAssignment:
    XAmzTargetSWBExternalServiceCreateAccountAssignmentRouter,
  XAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration:
    XAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationRouter,
  XAmzTargetSWBExternalServiceCreatePermissionSet:
    XAmzTargetSWBExternalServiceCreatePermissionSetRouter,
  XAmzTargetSWBExternalServiceDeleteAccountAssignment:
    XAmzTargetSWBExternalServiceDeleteAccountAssignmentRouter,
  XAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet:
    XAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetRouter,
  XAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration:
    XAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationRouter,
  XAmzTargetSWBExternalServiceDeletePermissionSet:
    XAmzTargetSWBExternalServiceDeletePermissionSetRouter,
  XAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet:
    XAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetRouter,
  XAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus:
    XAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusRouter,
  XAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus:
    XAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusRouter,
  XAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfiguration:
    XAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationRouter,
  XAmzTargetSWBExternalServiceDescribePermissionSet:
    XAmzTargetSWBExternalServiceDescribePermissionSetRouter,
  XAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus:
    XAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusRouter,
  XAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet:
    XAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetRouter,
  XAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet:
    XAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetRouter,
  XAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet:
    XAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetRouter,
  XAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet:
    XAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetRouter,
  XAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus:
    XAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusRouter,
  XAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatus:
    XAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusRouter,
  XAmzTargetSWBExternalServiceListAccountAssignments:
    XAmzTargetSWBExternalServiceListAccountAssignmentsRouter,
  XAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet:
    XAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetRouter,
  XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet:
    XAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetRouter,
  XAmzTargetSWBExternalServiceListInstances: XAmzTargetSWBExternalServiceListInstancesRouter,
  XAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSet:
    XAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetRouter,
  XAmzTargetSWBExternalServiceListPermissionSetProvisioningStatus:
    XAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusRouter,
  XAmzTargetSWBExternalServiceListPermissionSets:
    XAmzTargetSWBExternalServiceListPermissionSetsRouter,
  XAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccount:
    XAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountRouter,
  XAmzTargetSWBExternalServiceListTagsForResource:
    XAmzTargetSWBExternalServiceListTagsForResourceRouter,
  XAmzTargetSWBExternalServiceProvisionPermissionSet:
    XAmzTargetSWBExternalServiceProvisionPermissionSetRouter,
  XAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet:
    XAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetRouter,
  XAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet:
    XAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetRouter,
  XAmzTargetSWBExternalServiceTagResource: XAmzTargetSWBExternalServiceTagResourceRouter,
  XAmzTargetSWBExternalServiceUntagResource: XAmzTargetSWBExternalServiceUntagResourceRouter,
  XAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration:
    XAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationRouter,
  XAmzTargetSWBExternalServiceUpdatePermissionSet:
    XAmzTargetSWBExternalServiceUpdatePermissionSetRouter,
})
