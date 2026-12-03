import { initTRPC } from '@trpc/server'
import { XAmzTargetTransferServiceCreateAccessRouter } from './x-amz-target-transfer-service-create-access'
import { XAmzTargetTransferServiceCreateAgreementRouter } from './x-amz-target-transfer-service-create-agreement'
import { XAmzTargetTransferServiceCreateConnectorRouter } from './x-amz-target-transfer-service-create-connector'
import { XAmzTargetTransferServiceCreateProfileRouter } from './x-amz-target-transfer-service-create-profile'
import { XAmzTargetTransferServiceCreateServerRouter } from './x-amz-target-transfer-service-create-server'
import { XAmzTargetTransferServiceCreateUserRouter } from './x-amz-target-transfer-service-create-user'
import { XAmzTargetTransferServiceCreateWorkflowRouter } from './x-amz-target-transfer-service-create-workflow'
import { XAmzTargetTransferServiceDeleteAccessRouter } from './x-amz-target-transfer-service-delete-access'
import { XAmzTargetTransferServiceDeleteAgreementRouter } from './x-amz-target-transfer-service-delete-agreement'
import { XAmzTargetTransferServiceDeleteCertificateRouter } from './x-amz-target-transfer-service-delete-certificate'
import { XAmzTargetTransferServiceDeleteConnectorRouter } from './x-amz-target-transfer-service-delete-connector'
import { XAmzTargetTransferServiceDeleteHostKeyRouter } from './x-amz-target-transfer-service-delete-host-key'
import { XAmzTargetTransferServiceDeleteProfileRouter } from './x-amz-target-transfer-service-delete-profile'
import { XAmzTargetTransferServiceDeleteServerRouter } from './x-amz-target-transfer-service-delete-server'
import { XAmzTargetTransferServiceDeleteSshPublicKeyRouter } from './x-amz-target-transfer-service-delete-ssh-public-key'
import { XAmzTargetTransferServiceDeleteUserRouter } from './x-amz-target-transfer-service-delete-user'
import { XAmzTargetTransferServiceDeleteWorkflowRouter } from './x-amz-target-transfer-service-delete-workflow'
import { XAmzTargetTransferServiceDescribeAccessRouter } from './x-amz-target-transfer-service-describe-access'
import { XAmzTargetTransferServiceDescribeAgreementRouter } from './x-amz-target-transfer-service-describe-agreement'
import { XAmzTargetTransferServiceDescribeCertificateRouter } from './x-amz-target-transfer-service-describe-certificate'
import { XAmzTargetTransferServiceDescribeConnectorRouter } from './x-amz-target-transfer-service-describe-connector'
import { XAmzTargetTransferServiceDescribeExecutionRouter } from './x-amz-target-transfer-service-describe-execution'
import { XAmzTargetTransferServiceDescribeHostKeyRouter } from './x-amz-target-transfer-service-describe-host-key'
import { XAmzTargetTransferServiceDescribeProfileRouter } from './x-amz-target-transfer-service-describe-profile'
import { XAmzTargetTransferServiceDescribeSecurityPolicyRouter } from './x-amz-target-transfer-service-describe-security-policy'
import { XAmzTargetTransferServiceDescribeServerRouter } from './x-amz-target-transfer-service-describe-server'
import { XAmzTargetTransferServiceDescribeUserRouter } from './x-amz-target-transfer-service-describe-user'
import { XAmzTargetTransferServiceDescribeWorkflowRouter } from './x-amz-target-transfer-service-describe-workflow'
import { XAmzTargetTransferServiceImportCertificateRouter } from './x-amz-target-transfer-service-import-certificate'
import { XAmzTargetTransferServiceImportHostKeyRouter } from './x-amz-target-transfer-service-import-host-key'
import { XAmzTargetTransferServiceImportSshPublicKeyRouter } from './x-amz-target-transfer-service-import-ssh-public-key'
import { XAmzTargetTransferServiceListAccessesRouter } from './x-amz-target-transfer-service-list-accesses'
import { XAmzTargetTransferServiceListAgreementsRouter } from './x-amz-target-transfer-service-list-agreements'
import { XAmzTargetTransferServiceListCertificatesRouter } from './x-amz-target-transfer-service-list-certificates'
import { XAmzTargetTransferServiceListConnectorsRouter } from './x-amz-target-transfer-service-list-connectors'
import { XAmzTargetTransferServiceListExecutionsRouter } from './x-amz-target-transfer-service-list-executions'
import { XAmzTargetTransferServiceListHostKeysRouter } from './x-amz-target-transfer-service-list-host-keys'
import { XAmzTargetTransferServiceListProfilesRouter } from './x-amz-target-transfer-service-list-profiles'
import { XAmzTargetTransferServiceListSecurityPoliciesRouter } from './x-amz-target-transfer-service-list-security-policies'
import { XAmzTargetTransferServiceListServersRouter } from './x-amz-target-transfer-service-list-servers'
import { XAmzTargetTransferServiceListTagsForResourceRouter } from './x-amz-target-transfer-service-list-tags-for-resource'
import { XAmzTargetTransferServiceListUsersRouter } from './x-amz-target-transfer-service-list-users'
import { XAmzTargetTransferServiceListWorkflowsRouter } from './x-amz-target-transfer-service-list-workflows'
import { XAmzTargetTransferServiceSendWorkflowStepStateRouter } from './x-amz-target-transfer-service-send-workflow-step-state'
import { XAmzTargetTransferServiceStartFileTransferRouter } from './x-amz-target-transfer-service-start-file-transfer'
import { XAmzTargetTransferServiceStartServerRouter } from './x-amz-target-transfer-service-start-server'
import { XAmzTargetTransferServiceStopServerRouter } from './x-amz-target-transfer-service-stop-server'
import { XAmzTargetTransferServiceTagResourceRouter } from './x-amz-target-transfer-service-tag-resource'
import { XAmzTargetTransferServiceTestIdentityProviderRouter } from './x-amz-target-transfer-service-test-identity-provider'
import { XAmzTargetTransferServiceUntagResourceRouter } from './x-amz-target-transfer-service-untag-resource'
import { XAmzTargetTransferServiceUpdateAccessRouter } from './x-amz-target-transfer-service-update-access'
import { XAmzTargetTransferServiceUpdateAgreementRouter } from './x-amz-target-transfer-service-update-agreement'
import { XAmzTargetTransferServiceUpdateCertificateRouter } from './x-amz-target-transfer-service-update-certificate'
import { XAmzTargetTransferServiceUpdateConnectorRouter } from './x-amz-target-transfer-service-update-connector'
import { XAmzTargetTransferServiceUpdateHostKeyRouter } from './x-amz-target-transfer-service-update-host-key'
import { XAmzTargetTransferServiceUpdateProfileRouter } from './x-amz-target-transfer-service-update-profile'
import { XAmzTargetTransferServiceUpdateServerRouter } from './x-amz-target-transfer-service-update-server'
import { XAmzTargetTransferServiceUpdateUserRouter } from './x-amz-target-transfer-service-update-user'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetTransferServiceCreateAccess: XAmzTargetTransferServiceCreateAccessRouter,
  XAmzTargetTransferServiceCreateAgreement: XAmzTargetTransferServiceCreateAgreementRouter,
  XAmzTargetTransferServiceCreateConnector: XAmzTargetTransferServiceCreateConnectorRouter,
  XAmzTargetTransferServiceCreateProfile: XAmzTargetTransferServiceCreateProfileRouter,
  XAmzTargetTransferServiceCreateServer: XAmzTargetTransferServiceCreateServerRouter,
  XAmzTargetTransferServiceCreateUser: XAmzTargetTransferServiceCreateUserRouter,
  XAmzTargetTransferServiceCreateWorkflow: XAmzTargetTransferServiceCreateWorkflowRouter,
  XAmzTargetTransferServiceDeleteAccess: XAmzTargetTransferServiceDeleteAccessRouter,
  XAmzTargetTransferServiceDeleteAgreement: XAmzTargetTransferServiceDeleteAgreementRouter,
  XAmzTargetTransferServiceDeleteCertificate: XAmzTargetTransferServiceDeleteCertificateRouter,
  XAmzTargetTransferServiceDeleteConnector: XAmzTargetTransferServiceDeleteConnectorRouter,
  XAmzTargetTransferServiceDeleteHostKey: XAmzTargetTransferServiceDeleteHostKeyRouter,
  XAmzTargetTransferServiceDeleteProfile: XAmzTargetTransferServiceDeleteProfileRouter,
  XAmzTargetTransferServiceDeleteServer: XAmzTargetTransferServiceDeleteServerRouter,
  XAmzTargetTransferServiceDeleteSshPublicKey: XAmzTargetTransferServiceDeleteSshPublicKeyRouter,
  XAmzTargetTransferServiceDeleteUser: XAmzTargetTransferServiceDeleteUserRouter,
  XAmzTargetTransferServiceDeleteWorkflow: XAmzTargetTransferServiceDeleteWorkflowRouter,
  XAmzTargetTransferServiceDescribeAccess: XAmzTargetTransferServiceDescribeAccessRouter,
  XAmzTargetTransferServiceDescribeAgreement: XAmzTargetTransferServiceDescribeAgreementRouter,
  XAmzTargetTransferServiceDescribeCertificate: XAmzTargetTransferServiceDescribeCertificateRouter,
  XAmzTargetTransferServiceDescribeConnector: XAmzTargetTransferServiceDescribeConnectorRouter,
  XAmzTargetTransferServiceDescribeExecution: XAmzTargetTransferServiceDescribeExecutionRouter,
  XAmzTargetTransferServiceDescribeHostKey: XAmzTargetTransferServiceDescribeHostKeyRouter,
  XAmzTargetTransferServiceDescribeProfile: XAmzTargetTransferServiceDescribeProfileRouter,
  XAmzTargetTransferServiceDescribeSecurityPolicy:
    XAmzTargetTransferServiceDescribeSecurityPolicyRouter,
  XAmzTargetTransferServiceDescribeServer: XAmzTargetTransferServiceDescribeServerRouter,
  XAmzTargetTransferServiceDescribeUser: XAmzTargetTransferServiceDescribeUserRouter,
  XAmzTargetTransferServiceDescribeWorkflow: XAmzTargetTransferServiceDescribeWorkflowRouter,
  XAmzTargetTransferServiceImportCertificate: XAmzTargetTransferServiceImportCertificateRouter,
  XAmzTargetTransferServiceImportHostKey: XAmzTargetTransferServiceImportHostKeyRouter,
  XAmzTargetTransferServiceImportSshPublicKey: XAmzTargetTransferServiceImportSshPublicKeyRouter,
  XAmzTargetTransferServiceListAccesses: XAmzTargetTransferServiceListAccessesRouter,
  XAmzTargetTransferServiceListAgreements: XAmzTargetTransferServiceListAgreementsRouter,
  XAmzTargetTransferServiceListCertificates: XAmzTargetTransferServiceListCertificatesRouter,
  XAmzTargetTransferServiceListConnectors: XAmzTargetTransferServiceListConnectorsRouter,
  XAmzTargetTransferServiceListExecutions: XAmzTargetTransferServiceListExecutionsRouter,
  XAmzTargetTransferServiceListHostKeys: XAmzTargetTransferServiceListHostKeysRouter,
  XAmzTargetTransferServiceListProfiles: XAmzTargetTransferServiceListProfilesRouter,
  XAmzTargetTransferServiceListSecurityPolicies:
    XAmzTargetTransferServiceListSecurityPoliciesRouter,
  XAmzTargetTransferServiceListServers: XAmzTargetTransferServiceListServersRouter,
  XAmzTargetTransferServiceListTagsForResource: XAmzTargetTransferServiceListTagsForResourceRouter,
  XAmzTargetTransferServiceListUsers: XAmzTargetTransferServiceListUsersRouter,
  XAmzTargetTransferServiceListWorkflows: XAmzTargetTransferServiceListWorkflowsRouter,
  XAmzTargetTransferServiceSendWorkflowStepState:
    XAmzTargetTransferServiceSendWorkflowStepStateRouter,
  XAmzTargetTransferServiceStartFileTransfer: XAmzTargetTransferServiceStartFileTransferRouter,
  XAmzTargetTransferServiceStartServer: XAmzTargetTransferServiceStartServerRouter,
  XAmzTargetTransferServiceStopServer: XAmzTargetTransferServiceStopServerRouter,
  XAmzTargetTransferServiceTagResource: XAmzTargetTransferServiceTagResourceRouter,
  XAmzTargetTransferServiceTestIdentityProvider:
    XAmzTargetTransferServiceTestIdentityProviderRouter,
  XAmzTargetTransferServiceUntagResource: XAmzTargetTransferServiceUntagResourceRouter,
  XAmzTargetTransferServiceUpdateAccess: XAmzTargetTransferServiceUpdateAccessRouter,
  XAmzTargetTransferServiceUpdateAgreement: XAmzTargetTransferServiceUpdateAgreementRouter,
  XAmzTargetTransferServiceUpdateCertificate: XAmzTargetTransferServiceUpdateCertificateRouter,
  XAmzTargetTransferServiceUpdateConnector: XAmzTargetTransferServiceUpdateConnectorRouter,
  XAmzTargetTransferServiceUpdateHostKey: XAmzTargetTransferServiceUpdateHostKeyRouter,
  XAmzTargetTransferServiceUpdateProfile: XAmzTargetTransferServiceUpdateProfileRouter,
  XAmzTargetTransferServiceUpdateServer: XAmzTargetTransferServiceUpdateServerRouter,
  XAmzTargetTransferServiceUpdateUser: XAmzTargetTransferServiceUpdateUserRouter,
})
