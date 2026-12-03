import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1CodeReferences = os.postV1CodeReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CodeReferencesDeleteReports = os.postV1CodeReferencesDeleteReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsConfigId = os.getV1ConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConfigsConfigId = os.putV1ConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConfigsConfigId = os.deleteV1ConfigsConfigId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsConfigIdDeletedSettings = os.getV1ConfigsConfigIdDeletedSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ConfigsConfigIdEnvironmentsEnvironmentId =
  os.getV1ConfigsConfigIdEnvironmentsEnvironmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues =
  os.getV1ConfigsConfigIdEnvironmentsEnvironmentIdValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConfigsConfigIdSettings = os.getV1ConfigsConfigIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConfigsConfigIdSettings = os.postV1ConfigsConfigIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EnvironmentsEnvironmentId = os.getV1EnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1EnvironmentsEnvironmentId = os.putV1EnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1EnvironmentsEnvironmentId = os.deleteV1EnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey =
  os.postV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey =
  os.deleteV1EnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksIntegrationLinkTypeKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1EnvironmentsEnvironmentIdSettingsSettingIdValue =
  os.getV1EnvironmentsEnvironmentIdSettingsSettingIdValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EnvironmentsEnvironmentIdSettingsSettingIdValue =
  os.putV1EnvironmentsEnvironmentIdSettingsSettingIdValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue =
  os.patchV1EnvironmentsEnvironmentIdSettingsSettingIdValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1IntegrationLinkIntegrationLinkTypeKeyDetails =
  os.getV1IntegrationLinkIntegrationLinkTypeKeyDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JiraConnect = os.postV1JiraConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey =
  os.postV1JiraEnvironmentsEnvironmentIdSettingsSettingIdIntegrationLinksKey.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1Me = os.getV1Me.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Organizations = os.getV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdAuditlogs =
  os.getV1OrganizationsOrganizationIdAuditlogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsOrganizationIdMembers =
  os.getV1OrganizationsOrganizationIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdMembersUserId =
  os.postV1OrganizationsOrganizationIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrganizationsOrganizationIdMembersUserId =
  os.deleteV1OrganizationsOrganizationIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOrganizationIdProducts =
  os.postV1OrganizationsOrganizationIdProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PermissionsPermissionGroupId = os.getV1PermissionsPermissionGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PermissionsPermissionGroupId = os.putV1PermissionsPermissionGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1PermissionsPermissionGroupId = os.deleteV1PermissionsPermissionGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Products = os.getV1Products.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProductsProductId = os.getV1ProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProductsProductId = os.putV1ProductsProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProductsProductId = os.deleteV1ProductsProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdAuditlogs = os.getV1ProductsProductIdAuditlogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdConfigs = os.getV1ProductsProductIdConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdConfigs = os.postV1ProductsProductIdConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdEnvironments = os.getV1ProductsProductIdEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdEnvironments = os.postV1ProductsProductIdEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdMembers = os.getV1ProductsProductIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdMembersInvite = os.postV1ProductsProductIdMembersInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProductsProductIdMembersUserId =
  os.deleteV1ProductsProductIdMembersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProductsProductIdPermissions = os.getV1ProductsProductIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdPermissions = os.postV1ProductsProductIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdSegments = os.getV1ProductsProductIdSegments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdSegments = os.postV1ProductsProductIdSegments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProductsProductIdTags = os.getV1ProductsProductIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProductsProductIdTags = os.postV1ProductsProductIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SegmentsSegmentId = os.getV1SegmentsSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SegmentsSegmentId = os.putV1SegmentsSegmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SegmentsSegmentId = os.deleteV1SegmentsSegmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SettingsSettingId = os.getV1SettingsSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SettingsSettingId = os.deleteV1SettingsSettingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SettingsSettingId = os.patchV1SettingsSettingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SettingsSettingKeyOrIdValue = os.getV1SettingsSettingKeyOrIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1SettingsSettingKeyOrIdValue = os.putV1SettingsSettingKeyOrIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1SettingsSettingKeyOrIdValue = os.patchV1SettingsSettingKeyOrIdValue.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TagsTagId = os.getV1TagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TagsTagId = os.putV1TagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TagsTagId = os.deleteV1TagsTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TagsTagIdSettings = os.getV1TagsTagIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
