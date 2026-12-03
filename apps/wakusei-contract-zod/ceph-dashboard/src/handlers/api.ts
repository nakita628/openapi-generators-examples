import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiAuth = os.postApiAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthCheck = os.postApiAuthCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAuthLogout = os.postApiAuthLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockImage = os.getApiBlockImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockImage = os.postApiBlockImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockImageCloneFormatVersion = os.getApiBlockImageCloneFormatVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlockImageDefaultFeatures = os.getApiBlockImageDefaultFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlockImageTrash = os.getApiBlockImageTrash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockImageTrashPurge = os.postApiBlockImageTrashPurge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiBlockImageTrashImageIdSpec = os.deleteApiBlockImageTrashImageIdSpec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockImageTrashImageIdSpecRestore =
  os.postApiBlockImageTrashImageIdSpecRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockImageImageSpec = os.getApiBlockImageImageSpec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiBlockImageImageSpec = os.putApiBlockImageImageSpec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiBlockImageImageSpec = os.deleteApiBlockImageImageSpec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockImageImageSpecCopy = os.postApiBlockImageImageSpecCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockImageImageSpecFlatten = os.postApiBlockImageImageSpecFlatten.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockImageImageSpecMoveTrash = os.postApiBlockImageImageSpecMoveTrash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockImageImageSpecSnap = os.postApiBlockImageImageSpecSnap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiBlockImageImageSpecSnapSnapshotName =
  os.putApiBlockImageImageSpecSnapSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBlockImageImageSpecSnapSnapshotName =
  os.deleteApiBlockImageImageSpecSnapSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockImageImageSpecSnapSnapshotNameClone =
  os.postApiBlockImageImageSpecSnapSnapshotNameClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockImageImageSpecSnapSnapshotNameRollback =
  os.postApiBlockImageImageSpecSnapSnapshotNameRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockMirroringPoolPoolName = os.getApiBlockMirroringPoolPoolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiBlockMirroringPoolPoolName = os.putApiBlockMirroringPoolPoolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockMirroringPoolPoolNameBootstrapPeer =
  os.postApiBlockMirroringPoolPoolNameBootstrapPeer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockMirroringPoolPoolNameBootstrapToken =
  os.postApiBlockMirroringPoolPoolNameBootstrapToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockMirroringPoolPoolNamePeer = os.getApiBlockMirroringPoolPoolNamePeer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockMirroringPoolPoolNamePeer =
  os.postApiBlockMirroringPoolPoolNamePeer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockMirroringPoolPoolNamePeerPeerUuid =
  os.getApiBlockMirroringPoolPoolNamePeerPeerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiBlockMirroringPoolPoolNamePeerPeerUuid =
  os.putApiBlockMirroringPoolPoolNamePeerPeerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBlockMirroringPoolPoolNamePeerPeerUuid =
  os.deleteApiBlockMirroringPoolPoolNamePeerPeerUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockMirroringSiteName = os.getApiBlockMirroringSiteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiBlockMirroringSiteName = os.putApiBlockMirroringSiteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlockMirroringSummary = os.getApiBlockMirroringSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlockMirroringPoolNameImageNameSummary =
  os.getApiBlockMirroringPoolNameImageNameSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockPoolPoolNameGroup = os.getApiBlockPoolPoolNameGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockPoolPoolNameGroup = os.postApiBlockPoolPoolNameGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlockPoolPoolNameGroupGroupName =
  os.getApiBlockPoolPoolNameGroupGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiBlockPoolPoolNameGroupGroupName =
  os.putApiBlockPoolPoolNameGroupGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBlockPoolPoolNameGroupGroupName =
  os.deleteApiBlockPoolPoolNameGroupGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockPoolPoolNameGroupGroupNameImage =
  os.postApiBlockPoolPoolNameGroupGroupNameImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBlockPoolPoolNameGroupGroupNameImage =
  os.deleteApiBlockPoolPoolNameGroupGroupNameImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockPoolPoolNameGroupGroupNameSnap =
  os.getApiBlockPoolPoolNameGroupGroupNameSnap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockPoolPoolNameGroupGroupNameSnap =
  os.postApiBlockPoolPoolNameGroupGroupNameSnap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName =
  os.getApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName =
  os.putApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName =
  os.deleteApiBlockPoolPoolNameGroupGroupNameSnapSnapshotName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback =
  os.postApiBlockPoolPoolNameGroupGroupNameSnapSnapshotNameRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBlockPoolPoolNameNamespace = os.getApiBlockPoolPoolNameNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiBlockPoolPoolNameNamespace = os.postApiBlockPoolPoolNameNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiBlockPoolPoolNameNamespaceNamespace =
  os.deleteApiBlockPoolPoolNameNamespaceNamespace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfs = os.getApiCephfs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfs = os.postApiCephfs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiCephfsAuth = os.putApiCephfsAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsMirror = os.postApiCephfsMirror.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsMirrorDaemonStatus = os.getApiCephfsMirrorDaemonStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsMirrorDirectory = os.postApiCephfsMirrorDirectory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsMirrorDirectory = os.deleteApiCephfsMirrorDirectory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsMirrorDirectoryFsName = os.getApiCephfsMirrorDirectoryFsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsMirrorDisable = os.postApiCephfsMirrorDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsMirrorEnable = os.postApiCephfsMirrorEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsMirrorToken = os.postApiCephfsMirrorToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsMirrorFsName = os.getApiCephfsMirrorFsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsMirrorFsNameCheckpoint = os.getApiCephfsMirrorFsNameCheckpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsMirrorFsNameCheckpoint = os.postApiCephfsMirrorFsNameCheckpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsMirrorFsNameCheckpoint =
  os.deleteApiCephfsMirrorFsNameCheckpoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsMirrorFsNameCheckpointNow =
  os.postApiCephfsMirrorFsNameCheckpointNow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsMirrorFsNameStatus = os.getApiCephfsMirrorFsNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsMirrorFsNamePeerUuid = os.deleteApiCephfsMirrorFsNamePeerUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsRemoveName = os.deleteApiCephfsRemoveName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiCephfsRename = os.putApiCephfsRename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsSnapshotSchedule = os.postApiCephfsSnapshotSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSnapshotScheduleFs = os.getApiCephfsSnapshotScheduleFs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiCephfsSnapshotScheduleFsPath = os.putApiCephfsSnapshotScheduleFsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsSnapshotScheduleFsPathActivate =
  os.postApiCephfsSnapshotScheduleFsPathActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsSnapshotScheduleFsPathDeactivate =
  os.postApiCephfsSnapshotScheduleFsPathDeactivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot =
  os.deleteApiCephfsSnapshotScheduleFsPathDeleteSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsSubvolume = os.postApiCephfsSubvolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsSubvolumeGroup = os.postApiCephfsSubvolumeGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeGroupVolName = os.getApiCephfsSubvolumeGroupVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiCephfsSubvolumeGroupVolName = os.putApiCephfsSubvolumeGroupVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsSubvolumeGroupVolName = os.deleteApiCephfsSubvolumeGroupVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeGroupVolNameInfo =
  os.getApiCephfsSubvolumeGroupVolNameInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsSubvolumeSnapshot = os.postApiCephfsSubvolumeSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsSubvolumeSnapshotClone = os.postApiCephfsSubvolumeSnapshotClone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeSnapshotVolNameSubvolName =
  os.getApiCephfsSubvolumeSnapshotVolNameSubvolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCephfsSubvolumeSnapshotVolNameSubvolName =
  os.deleteApiCephfsSubvolumeSnapshotVolNameSubvolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo =
  os.getApiCephfsSubvolumeSnapshotVolNameSubvolNameInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsSubvolumeVolName = os.getApiCephfsSubvolumeVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiCephfsSubvolumeVolName = os.putApiCephfsSubvolumeVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsSubvolumeVolName = os.deleteApiCephfsSubvolumeVolName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeVolNameExists = os.getApiCephfsSubvolumeVolNameExists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeVolNameInfo = os.getApiCephfsSubvolumeVolNameInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsSubvolumeVolNameSnapshotVisibility =
  os.getApiCephfsSubvolumeVolNameSnapshotVisibility.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiCephfsSubvolumeVolNameSnapshotVisibility =
  os.putApiCephfsSubvolumeVolNameSnapshotVisibility.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsFsId = os.getApiCephfsFsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCephfsFsIdClientClientId = os.deleteApiCephfsFsIdClientClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsFsIdClients = os.getApiCephfsFsIdClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsFsIdGetRootDirectory = os.getApiCephfsFsIdGetRootDirectory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsFsIdLsDir = os.getApiCephfsFsIdLsDir.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCephfsFsIdMdsCounters = os.getApiCephfsFsIdMdsCounters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsFsIdQuota = os.getApiCephfsFsIdQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiCephfsFsIdQuota = os.putApiCephfsFsIdQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiCephfsFsIdRenamePath = os.putApiCephfsFsIdRenamePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsFsIdSnapshot = os.postApiCephfsFsIdSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCephfsFsIdSnapshot = os.deleteApiCephfsFsIdSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCephfsFsIdStatfs = os.getApiCephfsFsIdStatfs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCephfsFsIdTree = os.postApiCephfsFsIdTree.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCephfsFsIdTree = os.deleteApiCephfsFsIdTree.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCephfsFsIdUnlink = os.deleteApiCephfsFsIdUnlink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiCephfsFsIdWriteToFile = os.postApiCephfsFsIdWriteToFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCluster = os.getApiCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiCluster = os.putApiCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiClusterUpgrade = os.getApiClusterUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiClusterUpgradePause = os.putApiClusterUpgradePause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiClusterUpgradeResume = os.putApiClusterUpgradeResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiClusterUpgradeStart = os.postApiClusterUpgradeStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiClusterUpgradeStatus = os.getApiClusterUpgradeStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiClusterUpgradeStop = os.putApiClusterUpgradeStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiClusterUser = os.getApiClusterUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiClusterUser = os.postApiClusterUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiClusterUser = os.putApiClusterUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiClusterUserExport = os.postApiClusterUserExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiClusterUserUserEntities = os.deleteApiClusterUserUserEntities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiClusterConf = os.getApiClusterConf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiClusterConf = os.postApiClusterConf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiClusterConf = os.putApiClusterConf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiClusterConfFilter = os.getApiClusterConfFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiClusterConfName = os.getApiClusterConfName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiClusterConfName = os.deleteApiClusterConfName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCrushRule = os.getApiCrushRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCrushRule = os.postApiCrushRule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCrushRuleName = os.getApiCrushRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCrushRuleName = os.deleteApiCrushRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDaemon = os.getApiDaemon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiDaemonDaemonName = os.putApiDaemonDaemonName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiErasureCodeProfile = os.getApiErasureCodeProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiErasureCodeProfile = os.postApiErasureCodeProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiErasureCodeProfileName = os.getApiErasureCodeProfileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiErasureCodeProfileName = os.deleteApiErasureCodeProfileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFeatureToggles = os.getApiFeatureToggles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFeedback = os.getApiFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFeedback = os.postApiFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFeedbackApiKey = os.getApiFeedbackApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFeedbackApiKey = os.postApiFeedbackApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFeedbackApiKey = os.deleteApiFeedbackApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiGrafanaDashboards = os.postApiGrafanaDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGrafanaUrl = os.getApiGrafanaUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiGrafanaValidationParams = os.getApiGrafanaValidationParams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHardwareCompression = os.getApiHardwareCompression.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHardwareHosts = os.getApiHardwareHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHardwareHostsHostname = os.getApiHardwareHostsHostname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHardwareSummary = os.getApiHardwareSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealthFull = os.getApiHealthFull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealthGetClusterCapacity = os.getApiHealthGetClusterCapacity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHealthGetClusterFsid = os.getApiHealthGetClusterFsid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHealthGetTelemetryStatus = os.getApiHealthGetTelemetryStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHealthMinimal = os.getApiHealthMinimal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealthSnapshot = os.getApiHealthSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHost = os.getApiHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiHost = os.postApiHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHostHostname = os.getApiHostHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiHostHostname = os.putApiHostHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiHostHostname = os.deleteApiHostHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHostHostnameDaemons = os.getApiHostHostnameDaemons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHostHostnameDevices = os.getApiHostHostnameDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiHostHostnameIdentifyDevice = os.postApiHostHostnameIdentifyDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHostHostnameInventory = os.getApiHostHostnameInventory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiHostHostnameSmart = os.getApiHostHostnameSmart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIscsiDiscoveryauth = os.getApiIscsiDiscoveryauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiIscsiDiscoveryauth = os.putApiIscsiDiscoveryauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIscsiTarget = os.getApiIscsiTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiIscsiTarget = os.postApiIscsiTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIscsiTargetTargetIqn = os.getApiIscsiTargetTargetIqn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiIscsiTargetTargetIqn = os.putApiIscsiTargetTargetIqn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiIscsiTargetTargetIqn = os.deleteApiIscsiTargetTargetIqn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLogsAll = os.getApiLogsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLokiLabelNameValues = os.getApiLokiLabelNameValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiLokiLabels = os.getApiLokiLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLokiQuery = os.getApiLokiQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLokiQueryRange = os.getApiLokiQueryRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMgrModule = os.getApiMgrModule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMgrModuleModuleName = os.getApiMgrModuleModuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiMgrModuleModuleName = os.putApiMgrModuleModuleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiMgrModuleModuleNameDisable = os.postApiMgrModuleModuleNameDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiMgrModuleModuleNameEnable = os.postApiMgrModuleModuleNameEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMgrModuleModuleNameOptions = os.getApiMgrModuleModuleNameOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMonitor = os.getApiMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMotd = os.postApiMotd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiMotdClear = os.deleteApiMotdClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMultiClusterAuth = os.postApiMultiClusterAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiMultiClusterCheckTokenStatus = os.getApiMultiClusterCheckTokenStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiMultiClusterDeleteClusterClusterNameClusterUser =
  os.deleteApiMultiClusterDeleteClusterClusterNameClusterUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiMultiClusterEditCluster = os.putApiMultiClusterEditCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMultiClusterGetConfig = os.getApiMultiClusterGetConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMultiClusterGetPrometheusApiUrl =
  os.getApiMultiClusterGetPrometheusApiUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiMultiClusterReconnectCluster = os.putApiMultiClusterReconnectCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMultiClusterSecurityConfig = os.getApiMultiClusterSecurityConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiMultiClusterSetConfig = os.putApiMultiClusterSetConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNfsGaneshaCluster = os.getApiNfsGaneshaCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNfsGaneshaCluster = os.postApiNfsGaneshaCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNfsGaneshaClusterClusterId = os.getApiNfsGaneshaClusterClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiNfsGaneshaClusterClusterId = os.deleteApiNfsGaneshaClusterClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNfsGaneshaExport = os.getApiNfsGaneshaExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNfsGaneshaExport = os.postApiNfsGaneshaExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNfsGaneshaExportClusterIdExportId =
  os.getApiNfsGaneshaExportClusterIdExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNfsGaneshaExportClusterIdExportId =
  os.putApiNfsGaneshaExportClusterIdExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiNfsGaneshaExportClusterIdExportId =
  os.deleteApiNfsGaneshaExportClusterIdExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofGateway = os.getApiNvmeofGateway.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofGatewayGroup = os.getApiNvmeofGatewayGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofGatewayIoStats = os.putApiNvmeofGatewayIoStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofGatewayListenerInfoNqn = os.getApiNvmeofGatewayListenerInfoNqn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofGatewayLogLevel = os.getApiNvmeofGatewayLogLevel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiNvmeofGatewayLogLevel = os.putApiNvmeofGatewayLogLevel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiNvmeofGatewayRefreshNetwork = os.putApiNvmeofGatewayRefreshNetwork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofGatewayStats = os.getApiNvmeofGatewayStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofGatewayThreadStats = os.getApiNvmeofGatewayThreadStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofGatewayVersion = os.getApiNvmeofGatewayVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofSpdkLogLevel = os.getApiNvmeofSpdkLogLevel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSpdkLogLevel = os.putApiNvmeofSpdkLogLevel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSpdkLogLevelDisable = os.putApiNvmeofSpdkLogLevelDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofSubsystem = os.getApiNvmeofSubsystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiNvmeofSubsystem = os.postApiNvmeofSubsystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqn = os.getApiNvmeofSubsystemNqn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiNvmeofSubsystemNqn = os.deleteApiNvmeofSubsystemNqn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiNvmeofSubsystemNqnChangeKey = os.putApiNvmeofSubsystemNqnChangeKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofSubsystemNqnConnection = os.getApiNvmeofSubsystemNqnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofSubsystemNqnHost = os.getApiNvmeofSubsystemNqnHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiNvmeofSubsystemNqnHost = os.postApiNvmeofSubsystemNqnHost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiNvmeofSubsystemNqnHostHostNqn =
  os.deleteApiNvmeofSubsystemNqnHostHostNqn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey =
  os.putApiNvmeofSubsystemNqnHostHostNqnChangeControllerKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnHostHostNqnChangeKey =
  os.putApiNvmeofSubsystemNqnHostHostNqnChangeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey =
  os.putApiNvmeofSubsystemNqnHostHostNqnDelControllerKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnHostHostNqnDelKey =
  os.putApiNvmeofSubsystemNqnHostHostNqnDelKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqnListener = os.getApiNvmeofSubsystemNqnListener.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiNvmeofSubsystemNqnListener = os.postApiNvmeofSubsystemNqnListener.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid =
  os.deleteApiNvmeofSubsystemNqnListenerHostNameTraddrTrsvcid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqnNamespace = os.getApiNvmeofSubsystemNqnNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiNvmeofSubsystemNqnNamespace = os.postApiNvmeofSubsystemNqnNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiNvmeofSubsystemNqnNamespaceListHosts =
  os.getApiNvmeofSubsystemNqnNamespaceListHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqnNamespaceListLocations =
  os.getApiNvmeofSubsystemNqnNamespaceListLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqnNamespaceNsid =
  os.getApiNvmeofSubsystemNqnNamespaceNsid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiNvmeofSubsystemNqnNamespaceNsid =
  os.deleteApiNvmeofSubsystemNqnNamespaceNsid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiNvmeofSubsystemNqnNamespaceNsid =
  os.patchApiNvmeofSubsystemNqnNamespaceNsid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidAddHost =
  os.putApiNvmeofSubsystemNqnNamespaceNsidAddHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup =
  os.putApiNvmeofSubsystemNqnNamespaceNsidChangeLoadBalancingGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation =
  os.putApiNvmeofSubsystemNqnNamespaceNsidChangeLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility =
  os.putApiNvmeofSubsystemNqnNamespaceNsidChangeVisibility.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidDelHost =
  os.putApiNvmeofSubsystemNqnNamespaceNsidDelHost.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiNvmeofSubsystemNqnNamespaceNsidIoStats =
  os.getApiNvmeofSubsystemNqnNamespaceNsidIoStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize =
  os.putApiNvmeofSubsystemNqnNamespaceNsidRefreshSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidResize =
  os.putApiNvmeofSubsystemNqnNamespaceNsidResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize =
  os.putApiNvmeofSubsystemNqnNamespaceNsidSetAutoResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidSetQos =
  os.putApiNvmeofSubsystemNqnNamespaceNsidSetQos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage =
  os.putApiNvmeofSubsystemNqnNamespaceNsidSetRbdTrashImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnNamespaceNsidUnpin =
  os.putApiNvmeofSubsystemNqnNamespaceNsidUnpin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks =
  os.putApiNvmeofSubsystemNqnUseGroupConfigNetworkMasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsd = os.getApiOsd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOsd = os.postApiOsd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdFlags = os.getApiOsdFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiOsdFlags = os.putApiOsdFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdFlagsIndividual = os.getApiOsdFlagsIndividual.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiOsdFlagsIndividual = os.putApiOsdFlagsIndividual.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSafeToDelete = os.getApiOsdSafeToDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSafeToDestroy = os.getApiOsdSafeToDestroy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSettings = os.getApiOsdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSvcId = os.getApiOsdSvcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiOsdSvcId = os.putApiOsdSvcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiOsdSvcId = os.deleteApiOsdSvcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOsdSvcIdDestroy = os.postApiOsdSvcIdDestroy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSvcIdDevices = os.getApiOsdSvcIdDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSvcIdHistogram = os.getApiOsdSvcIdHistogram.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiOsdSvcIdMark = os.putApiOsdSvcIdMark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOsdSvcIdPurge = os.postApiOsdSvcIdPurge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOsdSvcIdReweight = os.postApiOsdSvcIdReweight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOsdSvcIdScrub = os.postApiOsdSvcIdScrub.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOsdSvcIdSmart = os.getApiOsdSvcIdSmart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerfCounters = os.getApiPerfCounters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPerfCountersMdsServiceId = os.getApiPerfCountersMdsServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersMgrServiceId = os.getApiPerfCountersMgrServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersMonServiceId = os.getApiPerfCountersMonServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersOsdServiceId = os.getApiPerfCountersOsdServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersRbdMirrorServiceId = os.getApiPerfCountersRbdMirrorServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersRgwServiceId = os.getApiPerfCountersRgwServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPerfCountersTcmuRunnerServiceId =
  os.getApiPerfCountersTcmuRunnerServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPool = os.getApiPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPool = os.postApiPool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPoolPoolName = os.getApiPoolPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiPoolPoolName = os.putApiPoolPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPoolPoolName = os.deleteApiPoolPoolName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPoolPoolNameConfiguration = os.getApiPoolPoolNameConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPoolPoolNameMigrate = os.postApiPoolPoolNameMigrate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPrometheus = os.getApiPrometheus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPrometheusAlertgroup = os.getApiPrometheusAlertgroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPrometheusData = os.getApiPrometheusData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPrometheusNotifications = os.getApiPrometheusNotifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPrometheusPrometheusQueryData = os.getApiPrometheusPrometheusQueryData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiPrometheusRemoveRemoteWrite = os.putApiPrometheusRemoveRemoteWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPrometheusRules = os.getApiPrometheusRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiPrometheusSetRemoteWrite = os.putApiPrometheusSetRemoteWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPrometheusSilence = os.postApiPrometheusSilence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiPrometheusSilenceSId = os.deleteApiPrometheusSilenceSId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPrometheusSilences = os.getApiPrometheusSilences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccounts = os.getApiRgwAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwAccounts = os.postApiRgwAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccountsExists = os.getApiRgwAccountsExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccountsAccountId = os.getApiRgwAccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwAccountsAccountId = os.putApiRgwAccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwAccountsAccountId = os.deleteApiRgwAccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwAccountsAccountIdQuota = os.putApiRgwAccountsAccountIdQuota.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwAccountsAccountIdQuotaStatus =
  os.putApiRgwAccountsAccountIdQuotaStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccountsAccountIdRoles = os.getApiRgwAccountsAccountIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRgwAccountsAccountIdRoles = os.postApiRgwAccountsAccountIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwAccountsAccountIdRoles = os.putApiRgwAccountsAccountIdRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwAccountsAccountIdRolesRoleName =
  os.getApiRgwAccountsAccountIdRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwAccountsAccountIdRolesRoleName =
  os.deleteApiRgwAccountsAccountIdRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccountsAccountIdRolesRoleNamePolicy =
  os.getApiRgwAccountsAccountIdRolesRoleNamePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwAccountsAccountIdRolesRoleNamePolicy =
  os.postApiRgwAccountsAccountIdRolesRoleNamePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName =
  os.getApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName =
  os.deleteApiRgwAccountsAccountIdRolesRoleNamePolicyPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwBucket = os.getApiRgwBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwBucket = os.postApiRgwBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwBucketDeleteEncryption = os.deleteApiRgwBucketDeleteEncryption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwBucketGetEncryption = os.getApiRgwBucketGetEncryption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwBucketGetEncryptionConfig = os.getApiRgwBucketGetEncryptionConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwBucketLifecycle = os.getApiRgwBucketLifecycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwBucketLifecycle = os.putApiRgwBucketLifecycle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwBucketNotification = os.getApiRgwBucketNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwBucketNotification = os.putApiRgwBucketNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwBucketNotification = os.deleteApiRgwBucketNotification.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwBucketRatelimit = os.getApiRgwBucketRatelimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwBucketSetEncryptionConfig = os.putApiRgwBucketSetEncryptionConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwBucketBucket = os.getApiRgwBucketBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwBucketBucket = os.putApiRgwBucketBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwBucketBucket = os.deleteApiRgwBucketBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwBucketUidRatelimit = os.getApiRgwBucketUidRatelimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwBucketUidRatelimit = os.putApiRgwBucketUidRatelimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwDaemon = os.getApiRgwDaemon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwDaemonSetMultisiteConfig = os.putApiRgwDaemonSetMultisiteConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwDaemonSvcId = os.getApiRgwDaemonSvcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwMultisiteSyncFlow = os.putApiRgwMultisiteSyncFlow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId =
  os.deleteApiRgwMultisiteSyncFlowFlowIdFlowTypeGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwMultisiteSyncPipe = os.putApiRgwMultisiteSyncPipe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwMultisiteSyncPipeGroupIdPipeId =
  os.deleteApiRgwMultisiteSyncPipeGroupIdPipeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwMultisiteSyncPolicy = os.getApiRgwMultisiteSyncPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRgwMultisiteSyncPolicyGroup = os.postApiRgwMultisiteSyncPolicyGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwMultisiteSyncPolicyGroup = os.putApiRgwMultisiteSyncPolicyGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwMultisiteSyncPolicyGroupGroupId =
  os.getApiRgwMultisiteSyncPolicyGroupGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwMultisiteSyncPolicyGroupGroupId =
  os.deleteApiRgwMultisiteSyncPolicyGroupGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwMultisiteSyncStatus = os.getApiRgwMultisiteSyncStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwRealm = os.getApiRgwRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwRealm = os.postApiRgwRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwRealmGetAllRealmsInfo = os.getApiRgwRealmGetAllRealmsInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwRealmGetRealmTokens = os.getApiRgwRealmGetRealmTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRgwRealmImportRealmToken = os.postApiRgwRealmImportRealmToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwRealmRealmName = os.getApiRgwRealmRealmName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwRealmRealmName = os.putApiRgwRealmRealmName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwRealmRealmName = os.deleteApiRgwRealmRealmName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwSite = os.getApiRgwSite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwTopic = os.getApiRgwTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwTopic = os.postApiRgwTopic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwTopicKey = os.getApiRgwTopicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwTopicKey = os.deleteApiRgwTopicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUser = os.getApiRgwUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwUser = os.postApiRgwUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUserGetEmails = os.getApiRgwUserGetEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUserRatelimit = os.getApiRgwUserRatelimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUserUid = os.getApiRgwUserUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwUserUid = os.putApiRgwUserUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwUserUid = os.deleteApiRgwUserUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwUserUidCapability = os.postApiRgwUserUidCapability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwUserUidCapability = os.deleteApiRgwUserUidCapability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRgwUserUidKey = os.postApiRgwUserUidKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwUserUidKey = os.deleteApiRgwUserUidKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUserUidQuota = os.getApiRgwUserUidQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwUserUidQuota = os.putApiRgwUserUidQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwUserUidRatelimit = os.getApiRgwUserUidRatelimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwUserUidRatelimit = os.putApiRgwUserUidRatelimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRgwUserUidSubuser = os.postApiRgwUserUidSubuser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwUserUidSubuserSubuser = os.deleteApiRgwUserUidSubuserSubuser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwZone = os.getApiRgwZone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwZone = os.postApiRgwZone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwZoneCreateSystemUser = os.putApiRgwZoneCreateSystemUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwZoneGetAllZonesInfo = os.getApiRgwZoneGetAllZonesInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwZoneGetPoolNames = os.getApiRgwZoneGetPoolNames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwZoneGetUserList = os.getApiRgwZoneGetUserList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwZoneStorageClass = os.postApiRgwZoneStorageClass.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwZoneStorageClass = os.putApiRgwZoneStorageClass.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRgwZoneZoneName = os.getApiRgwZoneZoneName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRgwZoneZoneName = os.putApiRgwZoneZoneName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRgwZoneZoneName = os.deleteApiRgwZoneZoneName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwZonegroup = os.getApiRgwZonegroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwZonegroup = os.postApiRgwZonegroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwZonegroupGetAllZonegroupsInfo =
  os.getApiRgwZonegroupGetAllZonegroupsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId =
  os.getApiRgwZonegroupGetPlacementTargetByPlacementIdPlacementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRgwZonegroupStorageClass = os.postApiRgwZonegroupStorageClass.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwZonegroupStorageClass = os.putApiRgwZonegroupStorageClass.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwZonegroupStorageClassPlacementIdStorageClass =
  os.deleteApiRgwZonegroupStorageClassPlacementIdStorageClass.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRgwZonegroupZonegroupName = os.getApiRgwZonegroupZonegroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiRgwZonegroupZonegroupName = os.putApiRgwZonegroupZonegroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRgwZonegroupZonegroupName = os.deleteApiRgwZonegroupZonegroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiRole = os.getApiRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRole = os.postApiRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRoleName = os.getApiRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiRoleName = os.putApiRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiRoleName = os.deleteApiRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRoleNameClone = os.postApiRoleNameClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiService = os.getApiService.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiService = os.postApiService.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServiceCertificate = os.getApiServiceCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServiceCertificateRootCa = os.getApiServiceCertificateRootCa.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServiceCertificateServiceName = os.getApiServiceCertificateServiceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServiceKnownTypes = os.getApiServiceKnownTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiServiceServiceName = os.getApiServiceServiceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiServiceServiceName = os.putApiServiceServiceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiServiceServiceName = os.deleteApiServiceServiceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiServiceServiceNameDaemons = os.getApiServiceServiceNameDaemons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSettings = os.getApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSettings = os.putApiSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSettingsName = os.getApiSettingsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSettingsName = os.putApiSettingsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSettingsName = os.deleteApiSettingsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSmbCluster = os.getApiSmbCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSmbCluster = os.postApiSmbCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSmbClusterClusterId = os.getApiSmbClusterClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSmbClusterClusterId = os.deleteApiSmbClusterClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSmbJoinauth = os.getApiSmbJoinauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSmbJoinauth = os.postApiSmbJoinauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSmbJoinauthAuthId = os.getApiSmbJoinauthAuthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSmbJoinauthAuthId = os.deleteApiSmbJoinauthAuthId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSmbShare = os.getApiSmbShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSmbShare = os.postApiSmbShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSmbShareQos = os.putApiSmbShareQos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSmbShareClusterIdShareId = os.getApiSmbShareClusterIdShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSmbShareClusterIdShareId = os.deleteApiSmbShareClusterIdShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSmbUsersgroups = os.getApiSmbUsersgroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSmbUsersgroups = os.postApiSmbUsersgroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSmbUsersgroupsUsersGroupsId = os.getApiSmbUsersgroupsUsersGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSmbUsersgroupsUsersGroupsId = os.deleteApiSmbUsersgroupsUsersGroupsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSummary = os.getApiSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTask = os.getApiTask.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiTelemetry = os.putApiTelemetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTelemetryReport = os.getApiTelemetryReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUser = os.getApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUser = os.postApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserValidatePassword = os.postApiUserValidatePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiUserUsername = os.getApiUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiUserUsername = os.putApiUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUserUsername = os.deleteApiUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiUserUsernameChangePassword = os.postApiUserUsernameChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
