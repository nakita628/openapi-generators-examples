import { initTRPC } from '@trpc/server'
import { XAmzTargetWorkspacesServiceAssociateConnectionAliasRouter } from './x-amz-target-workspaces-service-associate-connection-alias'
import { XAmzTargetWorkspacesServiceAssociateIpGroupsRouter } from './x-amz-target-workspaces-service-associate-ip-groups'
import { XAmzTargetWorkspacesServiceAuthorizeIpRulesRouter } from './x-amz-target-workspaces-service-authorize-ip-rules'
import { XAmzTargetWorkspacesServiceCopyWorkspaceImageRouter } from './x-amz-target-workspaces-service-copy-workspace-image'
import { XAmzTargetWorkspacesServiceCreateConnectClientAddInRouter } from './x-amz-target-workspaces-service-create-connect-client-add-in'
import { XAmzTargetWorkspacesServiceCreateConnectionAliasRouter } from './x-amz-target-workspaces-service-create-connection-alias'
import { XAmzTargetWorkspacesServiceCreateIpGroupRouter } from './x-amz-target-workspaces-service-create-ip-group'
import { XAmzTargetWorkspacesServiceCreateStandbyWorkspacesRouter } from './x-amz-target-workspaces-service-create-standby-workspaces'
import { XAmzTargetWorkspacesServiceCreateTagsRouter } from './x-amz-target-workspaces-service-create-tags'
import { XAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageRouter } from './x-amz-target-workspaces-service-create-updated-workspace-image'
import { XAmzTargetWorkspacesServiceCreateWorkspaceBundleRouter } from './x-amz-target-workspaces-service-create-workspace-bundle'
import { XAmzTargetWorkspacesServiceCreateWorkspaceImageRouter } from './x-amz-target-workspaces-service-create-workspace-image'
import { XAmzTargetWorkspacesServiceCreateWorkspacesRouter } from './x-amz-target-workspaces-service-create-workspaces'
import { XAmzTargetWorkspacesServiceDeleteClientBrandingRouter } from './x-amz-target-workspaces-service-delete-client-branding'
import { XAmzTargetWorkspacesServiceDeleteConnectClientAddInRouter } from './x-amz-target-workspaces-service-delete-connect-client-add-in'
import { XAmzTargetWorkspacesServiceDeleteConnectionAliasRouter } from './x-amz-target-workspaces-service-delete-connection-alias'
import { XAmzTargetWorkspacesServiceDeleteIpGroupRouter } from './x-amz-target-workspaces-service-delete-ip-group'
import { XAmzTargetWorkspacesServiceDeleteTagsRouter } from './x-amz-target-workspaces-service-delete-tags'
import { XAmzTargetWorkspacesServiceDeleteWorkspaceBundleRouter } from './x-amz-target-workspaces-service-delete-workspace-bundle'
import { XAmzTargetWorkspacesServiceDeleteWorkspaceImageRouter } from './x-amz-target-workspaces-service-delete-workspace-image'
import { XAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryRouter } from './x-amz-target-workspaces-service-deregister-workspace-directory'
import { XAmzTargetWorkspacesServiceDescribeAccountRouter } from './x-amz-target-workspaces-service-describe-account'
import { XAmzTargetWorkspacesServiceDescribeAccountModificationsRouter } from './x-amz-target-workspaces-service-describe-account-modifications'
import { XAmzTargetWorkspacesServiceDescribeClientBrandingRouter } from './x-amz-target-workspaces-service-describe-client-branding'
import { XAmzTargetWorkspacesServiceDescribeClientPropertiesRouter } from './x-amz-target-workspaces-service-describe-client-properties'
import { XAmzTargetWorkspacesServiceDescribeConnectClientAddInsRouter } from './x-amz-target-workspaces-service-describe-connect-client-add-ins'
import { XAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsRouter } from './x-amz-target-workspaces-service-describe-connection-alias-permissions'
import { XAmzTargetWorkspacesServiceDescribeConnectionAliasesRouter } from './x-amz-target-workspaces-service-describe-connection-aliases'
import { XAmzTargetWorkspacesServiceDescribeIpGroupsRouter } from './x-amz-target-workspaces-service-describe-ip-groups'
import { XAmzTargetWorkspacesServiceDescribeTagsRouter } from './x-amz-target-workspaces-service-describe-tags'
import { XAmzTargetWorkspacesServiceDescribeWorkspaceBundlesRouter } from './x-amz-target-workspaces-service-describe-workspace-bundles'
import { XAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesRouter } from './x-amz-target-workspaces-service-describe-workspace-directories'
import { XAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsRouter } from './x-amz-target-workspaces-service-describe-workspace-image-permissions'
import { XAmzTargetWorkspacesServiceDescribeWorkspaceImagesRouter } from './x-amz-target-workspaces-service-describe-workspace-images'
import { XAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsRouter } from './x-amz-target-workspaces-service-describe-workspace-snapshots'
import { XAmzTargetWorkspacesServiceDescribeWorkspacesRouter } from './x-amz-target-workspaces-service-describe-workspaces'
import { XAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusRouter } from './x-amz-target-workspaces-service-describe-workspaces-connection-status'
import { XAmzTargetWorkspacesServiceDisassociateConnectionAliasRouter } from './x-amz-target-workspaces-service-disassociate-connection-alias'
import { XAmzTargetWorkspacesServiceDisassociateIpGroupsRouter } from './x-amz-target-workspaces-service-disassociate-ip-groups'
import { XAmzTargetWorkspacesServiceImportClientBrandingRouter } from './x-amz-target-workspaces-service-import-client-branding'
import { XAmzTargetWorkspacesServiceImportWorkspaceImageRouter } from './x-amz-target-workspaces-service-import-workspace-image'
import { XAmzTargetWorkspacesServiceListAvailableManagementCidrRangesRouter } from './x-amz-target-workspaces-service-list-available-management-cidr-ranges'
import { XAmzTargetWorkspacesServiceMigrateWorkspaceRouter } from './x-amz-target-workspaces-service-migrate-workspace'
import { XAmzTargetWorkspacesServiceModifyAccountRouter } from './x-amz-target-workspaces-service-modify-account'
import { XAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesRouter } from './x-amz-target-workspaces-service-modify-certificate-based-auth-properties'
import { XAmzTargetWorkspacesServiceModifyClientPropertiesRouter } from './x-amz-target-workspaces-service-modify-client-properties'
import { XAmzTargetWorkspacesServiceModifySamlPropertiesRouter } from './x-amz-target-workspaces-service-modify-saml-properties'
import { XAmzTargetWorkspacesServiceModifySelfservicePermissionsRouter } from './x-amz-target-workspaces-service-modify-selfservice-permissions'
import { XAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesRouter } from './x-amz-target-workspaces-service-modify-workspace-access-properties'
import { XAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesRouter } from './x-amz-target-workspaces-service-modify-workspace-creation-properties'
import { XAmzTargetWorkspacesServiceModifyWorkspacePropertiesRouter } from './x-amz-target-workspaces-service-modify-workspace-properties'
import { XAmzTargetWorkspacesServiceModifyWorkspaceStateRouter } from './x-amz-target-workspaces-service-modify-workspace-state'
import { XAmzTargetWorkspacesServiceRebootWorkspacesRouter } from './x-amz-target-workspaces-service-reboot-workspaces'
import { XAmzTargetWorkspacesServiceRebuildWorkspacesRouter } from './x-amz-target-workspaces-service-rebuild-workspaces'
import { XAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryRouter } from './x-amz-target-workspaces-service-register-workspace-directory'
import { XAmzTargetWorkspacesServiceRestoreWorkspaceRouter } from './x-amz-target-workspaces-service-restore-workspace'
import { XAmzTargetWorkspacesServiceRevokeIpRulesRouter } from './x-amz-target-workspaces-service-revoke-ip-rules'
import { XAmzTargetWorkspacesServiceStartWorkspacesRouter } from './x-amz-target-workspaces-service-start-workspaces'
import { XAmzTargetWorkspacesServiceStopWorkspacesRouter } from './x-amz-target-workspaces-service-stop-workspaces'
import { XAmzTargetWorkspacesServiceTerminateWorkspacesRouter } from './x-amz-target-workspaces-service-terminate-workspaces'
import { XAmzTargetWorkspacesServiceUpdateConnectClientAddInRouter } from './x-amz-target-workspaces-service-update-connect-client-add-in'
import { XAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionRouter } from './x-amz-target-workspaces-service-update-connection-alias-permission'
import { XAmzTargetWorkspacesServiceUpdateRulesOfIpGroupRouter } from './x-amz-target-workspaces-service-update-rules-of-ip-group'
import { XAmzTargetWorkspacesServiceUpdateWorkspaceBundleRouter } from './x-amz-target-workspaces-service-update-workspace-bundle'
import { XAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionRouter } from './x-amz-target-workspaces-service-update-workspace-image-permission'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetWorkspacesServiceAssociateConnectionAlias:
    XAmzTargetWorkspacesServiceAssociateConnectionAliasRouter,
  XAmzTargetWorkspacesServiceAssociateIpGroups: XAmzTargetWorkspacesServiceAssociateIpGroupsRouter,
  XAmzTargetWorkspacesServiceAuthorizeIpRules: XAmzTargetWorkspacesServiceAuthorizeIpRulesRouter,
  XAmzTargetWorkspacesServiceCopyWorkspaceImage:
    XAmzTargetWorkspacesServiceCopyWorkspaceImageRouter,
  XAmzTargetWorkspacesServiceCreateConnectClientAddIn:
    XAmzTargetWorkspacesServiceCreateConnectClientAddInRouter,
  XAmzTargetWorkspacesServiceCreateConnectionAlias:
    XAmzTargetWorkspacesServiceCreateConnectionAliasRouter,
  XAmzTargetWorkspacesServiceCreateIpGroup: XAmzTargetWorkspacesServiceCreateIpGroupRouter,
  XAmzTargetWorkspacesServiceCreateStandbyWorkspaces:
    XAmzTargetWorkspacesServiceCreateStandbyWorkspacesRouter,
  XAmzTargetWorkspacesServiceCreateTags: XAmzTargetWorkspacesServiceCreateTagsRouter,
  XAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImage:
    XAmzTargetWorkspacesServiceCreateUpdatedWorkspaceImageRouter,
  XAmzTargetWorkspacesServiceCreateWorkspaceBundle:
    XAmzTargetWorkspacesServiceCreateWorkspaceBundleRouter,
  XAmzTargetWorkspacesServiceCreateWorkspaceImage:
    XAmzTargetWorkspacesServiceCreateWorkspaceImageRouter,
  XAmzTargetWorkspacesServiceCreateWorkspaces: XAmzTargetWorkspacesServiceCreateWorkspacesRouter,
  XAmzTargetWorkspacesServiceDeleteClientBranding:
    XAmzTargetWorkspacesServiceDeleteClientBrandingRouter,
  XAmzTargetWorkspacesServiceDeleteConnectClientAddIn:
    XAmzTargetWorkspacesServiceDeleteConnectClientAddInRouter,
  XAmzTargetWorkspacesServiceDeleteConnectionAlias:
    XAmzTargetWorkspacesServiceDeleteConnectionAliasRouter,
  XAmzTargetWorkspacesServiceDeleteIpGroup: XAmzTargetWorkspacesServiceDeleteIpGroupRouter,
  XAmzTargetWorkspacesServiceDeleteTags: XAmzTargetWorkspacesServiceDeleteTagsRouter,
  XAmzTargetWorkspacesServiceDeleteWorkspaceBundle:
    XAmzTargetWorkspacesServiceDeleteWorkspaceBundleRouter,
  XAmzTargetWorkspacesServiceDeleteWorkspaceImage:
    XAmzTargetWorkspacesServiceDeleteWorkspaceImageRouter,
  XAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory:
    XAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryRouter,
  XAmzTargetWorkspacesServiceDescribeAccount: XAmzTargetWorkspacesServiceDescribeAccountRouter,
  XAmzTargetWorkspacesServiceDescribeAccountModifications:
    XAmzTargetWorkspacesServiceDescribeAccountModificationsRouter,
  XAmzTargetWorkspacesServiceDescribeClientBranding:
    XAmzTargetWorkspacesServiceDescribeClientBrandingRouter,
  XAmzTargetWorkspacesServiceDescribeClientProperties:
    XAmzTargetWorkspacesServiceDescribeClientPropertiesRouter,
  XAmzTargetWorkspacesServiceDescribeConnectClientAddIns:
    XAmzTargetWorkspacesServiceDescribeConnectClientAddInsRouter,
  XAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions:
    XAmzTargetWorkspacesServiceDescribeConnectionAliasPermissionsRouter,
  XAmzTargetWorkspacesServiceDescribeConnectionAliases:
    XAmzTargetWorkspacesServiceDescribeConnectionAliasesRouter,
  XAmzTargetWorkspacesServiceDescribeIpGroups: XAmzTargetWorkspacesServiceDescribeIpGroupsRouter,
  XAmzTargetWorkspacesServiceDescribeTags: XAmzTargetWorkspacesServiceDescribeTagsRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaceBundles:
    XAmzTargetWorkspacesServiceDescribeWorkspaceBundlesRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaceDirectories:
    XAmzTargetWorkspacesServiceDescribeWorkspaceDirectoriesRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions:
    XAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissionsRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaceImages:
    XAmzTargetWorkspacesServiceDescribeWorkspaceImagesRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots:
    XAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspaces:
    XAmzTargetWorkspacesServiceDescribeWorkspacesRouter,
  XAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatus:
    XAmzTargetWorkspacesServiceDescribeWorkspacesConnectionStatusRouter,
  XAmzTargetWorkspacesServiceDisassociateConnectionAlias:
    XAmzTargetWorkspacesServiceDisassociateConnectionAliasRouter,
  XAmzTargetWorkspacesServiceDisassociateIpGroups:
    XAmzTargetWorkspacesServiceDisassociateIpGroupsRouter,
  XAmzTargetWorkspacesServiceImportClientBranding:
    XAmzTargetWorkspacesServiceImportClientBrandingRouter,
  XAmzTargetWorkspacesServiceImportWorkspaceImage:
    XAmzTargetWorkspacesServiceImportWorkspaceImageRouter,
  XAmzTargetWorkspacesServiceListAvailableManagementCidrRanges:
    XAmzTargetWorkspacesServiceListAvailableManagementCidrRangesRouter,
  XAmzTargetWorkspacesServiceMigrateWorkspace: XAmzTargetWorkspacesServiceMigrateWorkspaceRouter,
  XAmzTargetWorkspacesServiceModifyAccount: XAmzTargetWorkspacesServiceModifyAccountRouter,
  XAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties:
    XAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesRouter,
  XAmzTargetWorkspacesServiceModifyClientProperties:
    XAmzTargetWorkspacesServiceModifyClientPropertiesRouter,
  XAmzTargetWorkspacesServiceModifySamlProperties:
    XAmzTargetWorkspacesServiceModifySamlPropertiesRouter,
  XAmzTargetWorkspacesServiceModifySelfservicePermissions:
    XAmzTargetWorkspacesServiceModifySelfservicePermissionsRouter,
  XAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties:
    XAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesRouter,
  XAmzTargetWorkspacesServiceModifyWorkspaceCreationProperties:
    XAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesRouter,
  XAmzTargetWorkspacesServiceModifyWorkspaceProperties:
    XAmzTargetWorkspacesServiceModifyWorkspacePropertiesRouter,
  XAmzTargetWorkspacesServiceModifyWorkspaceState:
    XAmzTargetWorkspacesServiceModifyWorkspaceStateRouter,
  XAmzTargetWorkspacesServiceRebootWorkspaces: XAmzTargetWorkspacesServiceRebootWorkspacesRouter,
  XAmzTargetWorkspacesServiceRebuildWorkspaces: XAmzTargetWorkspacesServiceRebuildWorkspacesRouter,
  XAmzTargetWorkspacesServiceRegisterWorkspaceDirectory:
    XAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryRouter,
  XAmzTargetWorkspacesServiceRestoreWorkspace: XAmzTargetWorkspacesServiceRestoreWorkspaceRouter,
  XAmzTargetWorkspacesServiceRevokeIpRules: XAmzTargetWorkspacesServiceRevokeIpRulesRouter,
  XAmzTargetWorkspacesServiceStartWorkspaces: XAmzTargetWorkspacesServiceStartWorkspacesRouter,
  XAmzTargetWorkspacesServiceStopWorkspaces: XAmzTargetWorkspacesServiceStopWorkspacesRouter,
  XAmzTargetWorkspacesServiceTerminateWorkspaces:
    XAmzTargetWorkspacesServiceTerminateWorkspacesRouter,
  XAmzTargetWorkspacesServiceUpdateConnectClientAddIn:
    XAmzTargetWorkspacesServiceUpdateConnectClientAddInRouter,
  XAmzTargetWorkspacesServiceUpdateConnectionAliasPermission:
    XAmzTargetWorkspacesServiceUpdateConnectionAliasPermissionRouter,
  XAmzTargetWorkspacesServiceUpdateRulesOfIpGroup:
    XAmzTargetWorkspacesServiceUpdateRulesOfIpGroupRouter,
  XAmzTargetWorkspacesServiceUpdateWorkspaceBundle:
    XAmzTargetWorkspacesServiceUpdateWorkspaceBundleRouter,
  XAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission:
    XAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionRouter,
})
