import { initTRPC } from '@trpc/server'
import { XAmzTargetDirectoryService20150416AcceptSharedDirectoryRouter } from './x-amz-target-directory-service20150416-accept-shared-directory'
import { XAmzTargetDirectoryService20150416AddIpRoutesRouter } from './x-amz-target-directory-service20150416-add-ip-routes'
import { XAmzTargetDirectoryService20150416AddRegionRouter } from './x-amz-target-directory-service20150416-add-region'
import { XAmzTargetDirectoryService20150416AddTagsToResourceRouter } from './x-amz-target-directory-service20150416-add-tags-to-resource'
import { XAmzTargetDirectoryService20150416CancelSchemaExtensionRouter } from './x-amz-target-directory-service20150416-cancel-schema-extension'
import { XAmzTargetDirectoryService20150416ConnectDirectoryRouter } from './x-amz-target-directory-service20150416-connect-directory'
import { XAmzTargetDirectoryService20150416CreateAliasRouter } from './x-amz-target-directory-service20150416-create-alias'
import { XAmzTargetDirectoryService20150416CreateComputerRouter } from './x-amz-target-directory-service20150416-create-computer'
import { XAmzTargetDirectoryService20150416CreateConditionalForwarderRouter } from './x-amz-target-directory-service20150416-create-conditional-forwarder'
import { XAmzTargetDirectoryService20150416CreateDirectoryRouter } from './x-amz-target-directory-service20150416-create-directory'
import { XAmzTargetDirectoryService20150416CreateLogSubscriptionRouter } from './x-amz-target-directory-service20150416-create-log-subscription'
import { XAmzTargetDirectoryService20150416CreateMicrosoftADRouter } from './x-amz-target-directory-service20150416-create-microsoft-ad'
import { XAmzTargetDirectoryService20150416CreateSnapshotRouter } from './x-amz-target-directory-service20150416-create-snapshot'
import { XAmzTargetDirectoryService20150416CreateTrustRouter } from './x-amz-target-directory-service20150416-create-trust'
import { XAmzTargetDirectoryService20150416DeleteConditionalForwarderRouter } from './x-amz-target-directory-service20150416-delete-conditional-forwarder'
import { XAmzTargetDirectoryService20150416DeleteDirectoryRouter } from './x-amz-target-directory-service20150416-delete-directory'
import { XAmzTargetDirectoryService20150416DeleteLogSubscriptionRouter } from './x-amz-target-directory-service20150416-delete-log-subscription'
import { XAmzTargetDirectoryService20150416DeleteSnapshotRouter } from './x-amz-target-directory-service20150416-delete-snapshot'
import { XAmzTargetDirectoryService20150416DeleteTrustRouter } from './x-amz-target-directory-service20150416-delete-trust'
import { XAmzTargetDirectoryService20150416DeregisterCertificateRouter } from './x-amz-target-directory-service20150416-deregister-certificate'
import { XAmzTargetDirectoryService20150416DeregisterEventTopicRouter } from './x-amz-target-directory-service20150416-deregister-event-topic'
import { XAmzTargetDirectoryService20150416DescribeCertificateRouter } from './x-amz-target-directory-service20150416-describe-certificate'
import { XAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsRouter } from './x-amz-target-directory-service20150416-describe-client-authentication-settings'
import { XAmzTargetDirectoryService20150416DescribeConditionalForwardersRouter } from './x-amz-target-directory-service20150416-describe-conditional-forwarders'
import { XAmzTargetDirectoryService20150416DescribeDirectoriesRouter } from './x-amz-target-directory-service20150416-describe-directories'
import { XAmzTargetDirectoryService20150416DescribeDomainControllersRouter } from './x-amz-target-directory-service20150416-describe-domain-controllers'
import { XAmzTargetDirectoryService20150416DescribeEventTopicsRouter } from './x-amz-target-directory-service20150416-describe-event-topics'
import { XAmzTargetDirectoryService20150416DescribeLDAPSSettingsRouter } from './x-amz-target-directory-service20150416-describe-ldaps-settings'
import { XAmzTargetDirectoryService20150416DescribeRegionsRouter } from './x-amz-target-directory-service20150416-describe-regions'
import { XAmzTargetDirectoryService20150416DescribeSettingsRouter } from './x-amz-target-directory-service20150416-describe-settings'
import { XAmzTargetDirectoryService20150416DescribeSharedDirectoriesRouter } from './x-amz-target-directory-service20150416-describe-shared-directories'
import { XAmzTargetDirectoryService20150416DescribeSnapshotsRouter } from './x-amz-target-directory-service20150416-describe-snapshots'
import { XAmzTargetDirectoryService20150416DescribeTrustsRouter } from './x-amz-target-directory-service20150416-describe-trusts'
import { XAmzTargetDirectoryService20150416DescribeUpdateDirectoryRouter } from './x-amz-target-directory-service20150416-describe-update-directory'
import { XAmzTargetDirectoryService20150416DisableClientAuthenticationRouter } from './x-amz-target-directory-service20150416-disable-client-authentication'
import { XAmzTargetDirectoryService20150416DisableLDAPSRouter } from './x-amz-target-directory-service20150416-disable-ldaps'
import { XAmzTargetDirectoryService20150416DisableRadiusRouter } from './x-amz-target-directory-service20150416-disable-radius'
import { XAmzTargetDirectoryService20150416DisableSsoRouter } from './x-amz-target-directory-service20150416-disable-sso'
import { XAmzTargetDirectoryService20150416EnableClientAuthenticationRouter } from './x-amz-target-directory-service20150416-enable-client-authentication'
import { XAmzTargetDirectoryService20150416EnableLDAPSRouter } from './x-amz-target-directory-service20150416-enable-ldaps'
import { XAmzTargetDirectoryService20150416EnableRadiusRouter } from './x-amz-target-directory-service20150416-enable-radius'
import { XAmzTargetDirectoryService20150416EnableSsoRouter } from './x-amz-target-directory-service20150416-enable-sso'
import { XAmzTargetDirectoryService20150416GetDirectoryLimitsRouter } from './x-amz-target-directory-service20150416-get-directory-limits'
import { XAmzTargetDirectoryService20150416GetSnapshotLimitsRouter } from './x-amz-target-directory-service20150416-get-snapshot-limits'
import { XAmzTargetDirectoryService20150416ListCertificatesRouter } from './x-amz-target-directory-service20150416-list-certificates'
import { XAmzTargetDirectoryService20150416ListIpRoutesRouter } from './x-amz-target-directory-service20150416-list-ip-routes'
import { XAmzTargetDirectoryService20150416ListLogSubscriptionsRouter } from './x-amz-target-directory-service20150416-list-log-subscriptions'
import { XAmzTargetDirectoryService20150416ListSchemaExtensionsRouter } from './x-amz-target-directory-service20150416-list-schema-extensions'
import { XAmzTargetDirectoryService20150416ListTagsForResourceRouter } from './x-amz-target-directory-service20150416-list-tags-for-resource'
import { XAmzTargetDirectoryService20150416RegisterCertificateRouter } from './x-amz-target-directory-service20150416-register-certificate'
import { XAmzTargetDirectoryService20150416RegisterEventTopicRouter } from './x-amz-target-directory-service20150416-register-event-topic'
import { XAmzTargetDirectoryService20150416RejectSharedDirectoryRouter } from './x-amz-target-directory-service20150416-reject-shared-directory'
import { XAmzTargetDirectoryService20150416RemoveIpRoutesRouter } from './x-amz-target-directory-service20150416-remove-ip-routes'
import { XAmzTargetDirectoryService20150416RemoveRegionRouter } from './x-amz-target-directory-service20150416-remove-region'
import { XAmzTargetDirectoryService20150416RemoveTagsFromResourceRouter } from './x-amz-target-directory-service20150416-remove-tags-from-resource'
import { XAmzTargetDirectoryService20150416ResetUserPasswordRouter } from './x-amz-target-directory-service20150416-reset-user-password'
import { XAmzTargetDirectoryService20150416RestoreFromSnapshotRouter } from './x-amz-target-directory-service20150416-restore-from-snapshot'
import { XAmzTargetDirectoryService20150416ShareDirectoryRouter } from './x-amz-target-directory-service20150416-share-directory'
import { XAmzTargetDirectoryService20150416StartSchemaExtensionRouter } from './x-amz-target-directory-service20150416-start-schema-extension'
import { XAmzTargetDirectoryService20150416UnshareDirectoryRouter } from './x-amz-target-directory-service20150416-unshare-directory'
import { XAmzTargetDirectoryService20150416UpdateConditionalForwarderRouter } from './x-amz-target-directory-service20150416-update-conditional-forwarder'
import { XAmzTargetDirectoryService20150416UpdateDirectorySetupRouter } from './x-amz-target-directory-service20150416-update-directory-setup'
import { XAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersRouter } from './x-amz-target-directory-service20150416-update-number-of-domain-controllers'
import { XAmzTargetDirectoryService20150416UpdateRadiusRouter } from './x-amz-target-directory-service20150416-update-radius'
import { XAmzTargetDirectoryService20150416UpdateSettingsRouter } from './x-amz-target-directory-service20150416-update-settings'
import { XAmzTargetDirectoryService20150416UpdateTrustRouter } from './x-amz-target-directory-service20150416-update-trust'
import { XAmzTargetDirectoryService20150416VerifyTrustRouter } from './x-amz-target-directory-service20150416-verify-trust'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetDirectoryService20150416AcceptSharedDirectory:
    XAmzTargetDirectoryService20150416AcceptSharedDirectoryRouter,
  XAmzTargetDirectoryService20150416AddIpRoutes:
    XAmzTargetDirectoryService20150416AddIpRoutesRouter,
  XAmzTargetDirectoryService20150416AddRegion: XAmzTargetDirectoryService20150416AddRegionRouter,
  XAmzTargetDirectoryService20150416AddTagsToResource:
    XAmzTargetDirectoryService20150416AddTagsToResourceRouter,
  XAmzTargetDirectoryService20150416CancelSchemaExtension:
    XAmzTargetDirectoryService20150416CancelSchemaExtensionRouter,
  XAmzTargetDirectoryService20150416ConnectDirectory:
    XAmzTargetDirectoryService20150416ConnectDirectoryRouter,
  XAmzTargetDirectoryService20150416CreateAlias:
    XAmzTargetDirectoryService20150416CreateAliasRouter,
  XAmzTargetDirectoryService20150416CreateComputer:
    XAmzTargetDirectoryService20150416CreateComputerRouter,
  XAmzTargetDirectoryService20150416CreateConditionalForwarder:
    XAmzTargetDirectoryService20150416CreateConditionalForwarderRouter,
  XAmzTargetDirectoryService20150416CreateDirectory:
    XAmzTargetDirectoryService20150416CreateDirectoryRouter,
  XAmzTargetDirectoryService20150416CreateLogSubscription:
    XAmzTargetDirectoryService20150416CreateLogSubscriptionRouter,
  XAmzTargetDirectoryService20150416CreateMicrosoftAD:
    XAmzTargetDirectoryService20150416CreateMicrosoftADRouter,
  XAmzTargetDirectoryService20150416CreateSnapshot:
    XAmzTargetDirectoryService20150416CreateSnapshotRouter,
  XAmzTargetDirectoryService20150416CreateTrust:
    XAmzTargetDirectoryService20150416CreateTrustRouter,
  XAmzTargetDirectoryService20150416DeleteConditionalForwarder:
    XAmzTargetDirectoryService20150416DeleteConditionalForwarderRouter,
  XAmzTargetDirectoryService20150416DeleteDirectory:
    XAmzTargetDirectoryService20150416DeleteDirectoryRouter,
  XAmzTargetDirectoryService20150416DeleteLogSubscription:
    XAmzTargetDirectoryService20150416DeleteLogSubscriptionRouter,
  XAmzTargetDirectoryService20150416DeleteSnapshot:
    XAmzTargetDirectoryService20150416DeleteSnapshotRouter,
  XAmzTargetDirectoryService20150416DeleteTrust:
    XAmzTargetDirectoryService20150416DeleteTrustRouter,
  XAmzTargetDirectoryService20150416DeregisterCertificate:
    XAmzTargetDirectoryService20150416DeregisterCertificateRouter,
  XAmzTargetDirectoryService20150416DeregisterEventTopic:
    XAmzTargetDirectoryService20150416DeregisterEventTopicRouter,
  XAmzTargetDirectoryService20150416DescribeCertificate:
    XAmzTargetDirectoryService20150416DescribeCertificateRouter,
  XAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings:
    XAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsRouter,
  XAmzTargetDirectoryService20150416DescribeConditionalForwarders:
    XAmzTargetDirectoryService20150416DescribeConditionalForwardersRouter,
  XAmzTargetDirectoryService20150416DescribeDirectories:
    XAmzTargetDirectoryService20150416DescribeDirectoriesRouter,
  XAmzTargetDirectoryService20150416DescribeDomainControllers:
    XAmzTargetDirectoryService20150416DescribeDomainControllersRouter,
  XAmzTargetDirectoryService20150416DescribeEventTopics:
    XAmzTargetDirectoryService20150416DescribeEventTopicsRouter,
  XAmzTargetDirectoryService20150416DescribeLDAPSSettings:
    XAmzTargetDirectoryService20150416DescribeLDAPSSettingsRouter,
  XAmzTargetDirectoryService20150416DescribeRegions:
    XAmzTargetDirectoryService20150416DescribeRegionsRouter,
  XAmzTargetDirectoryService20150416DescribeSettings:
    XAmzTargetDirectoryService20150416DescribeSettingsRouter,
  XAmzTargetDirectoryService20150416DescribeSharedDirectories:
    XAmzTargetDirectoryService20150416DescribeSharedDirectoriesRouter,
  XAmzTargetDirectoryService20150416DescribeSnapshots:
    XAmzTargetDirectoryService20150416DescribeSnapshotsRouter,
  XAmzTargetDirectoryService20150416DescribeTrusts:
    XAmzTargetDirectoryService20150416DescribeTrustsRouter,
  XAmzTargetDirectoryService20150416DescribeUpdateDirectory:
    XAmzTargetDirectoryService20150416DescribeUpdateDirectoryRouter,
  XAmzTargetDirectoryService20150416DisableClientAuthentication:
    XAmzTargetDirectoryService20150416DisableClientAuthenticationRouter,
  XAmzTargetDirectoryService20150416DisableLDAPS:
    XAmzTargetDirectoryService20150416DisableLDAPSRouter,
  XAmzTargetDirectoryService20150416DisableRadius:
    XAmzTargetDirectoryService20150416DisableRadiusRouter,
  XAmzTargetDirectoryService20150416DisableSso: XAmzTargetDirectoryService20150416DisableSsoRouter,
  XAmzTargetDirectoryService20150416EnableClientAuthentication:
    XAmzTargetDirectoryService20150416EnableClientAuthenticationRouter,
  XAmzTargetDirectoryService20150416EnableLDAPS:
    XAmzTargetDirectoryService20150416EnableLDAPSRouter,
  XAmzTargetDirectoryService20150416EnableRadius:
    XAmzTargetDirectoryService20150416EnableRadiusRouter,
  XAmzTargetDirectoryService20150416EnableSso: XAmzTargetDirectoryService20150416EnableSsoRouter,
  XAmzTargetDirectoryService20150416GetDirectoryLimits:
    XAmzTargetDirectoryService20150416GetDirectoryLimitsRouter,
  XAmzTargetDirectoryService20150416GetSnapshotLimits:
    XAmzTargetDirectoryService20150416GetSnapshotLimitsRouter,
  XAmzTargetDirectoryService20150416ListCertificates:
    XAmzTargetDirectoryService20150416ListCertificatesRouter,
  XAmzTargetDirectoryService20150416ListIpRoutes:
    XAmzTargetDirectoryService20150416ListIpRoutesRouter,
  XAmzTargetDirectoryService20150416ListLogSubscriptions:
    XAmzTargetDirectoryService20150416ListLogSubscriptionsRouter,
  XAmzTargetDirectoryService20150416ListSchemaExtensions:
    XAmzTargetDirectoryService20150416ListSchemaExtensionsRouter,
  XAmzTargetDirectoryService20150416ListTagsForResource:
    XAmzTargetDirectoryService20150416ListTagsForResourceRouter,
  XAmzTargetDirectoryService20150416RegisterCertificate:
    XAmzTargetDirectoryService20150416RegisterCertificateRouter,
  XAmzTargetDirectoryService20150416RegisterEventTopic:
    XAmzTargetDirectoryService20150416RegisterEventTopicRouter,
  XAmzTargetDirectoryService20150416RejectSharedDirectory:
    XAmzTargetDirectoryService20150416RejectSharedDirectoryRouter,
  XAmzTargetDirectoryService20150416RemoveIpRoutes:
    XAmzTargetDirectoryService20150416RemoveIpRoutesRouter,
  XAmzTargetDirectoryService20150416RemoveRegion:
    XAmzTargetDirectoryService20150416RemoveRegionRouter,
  XAmzTargetDirectoryService20150416RemoveTagsFromResource:
    XAmzTargetDirectoryService20150416RemoveTagsFromResourceRouter,
  XAmzTargetDirectoryService20150416ResetUserPassword:
    XAmzTargetDirectoryService20150416ResetUserPasswordRouter,
  XAmzTargetDirectoryService20150416RestoreFromSnapshot:
    XAmzTargetDirectoryService20150416RestoreFromSnapshotRouter,
  XAmzTargetDirectoryService20150416ShareDirectory:
    XAmzTargetDirectoryService20150416ShareDirectoryRouter,
  XAmzTargetDirectoryService20150416StartSchemaExtension:
    XAmzTargetDirectoryService20150416StartSchemaExtensionRouter,
  XAmzTargetDirectoryService20150416UnshareDirectory:
    XAmzTargetDirectoryService20150416UnshareDirectoryRouter,
  XAmzTargetDirectoryService20150416UpdateConditionalForwarder:
    XAmzTargetDirectoryService20150416UpdateConditionalForwarderRouter,
  XAmzTargetDirectoryService20150416UpdateDirectorySetup:
    XAmzTargetDirectoryService20150416UpdateDirectorySetupRouter,
  XAmzTargetDirectoryService20150416UpdateNumberOfDomainControllers:
    XAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersRouter,
  XAmzTargetDirectoryService20150416UpdateRadius:
    XAmzTargetDirectoryService20150416UpdateRadiusRouter,
  XAmzTargetDirectoryService20150416UpdateSettings:
    XAmzTargetDirectoryService20150416UpdateSettingsRouter,
  XAmzTargetDirectoryService20150416UpdateTrust:
    XAmzTargetDirectoryService20150416UpdateTrustRouter,
  XAmzTargetDirectoryService20150416VerifyTrust:
    XAmzTargetDirectoryService20150416VerifyTrustRouter,
})
