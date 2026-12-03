import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Flags = os.getV1Flags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstances = os.getV1ProjectsProjectInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsProjectInstances = os.postV1ProjectsProjectInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectInstancesInstance =
  os.getV1ProjectsProjectInstancesInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsProjectInstancesInstance =
  os.putV1ProjectsProjectInstancesInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectInstancesInstance =
  os.deleteV1ProjectsProjectInstancesInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsProjectInstancesInstance =
  os.patchV1ProjectsProjectInstancesInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceAddServerCa =
  os.postV1ProjectsProjectInstancesInstanceAddServerCa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceBackupRuns =
  os.getV1ProjectsProjectInstancesInstanceBackupRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceBackupRuns =
  os.postV1ProjectsProjectInstancesInstanceBackupRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceBackupRunsId =
  os.getV1ProjectsProjectInstancesInstanceBackupRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectInstancesInstanceBackupRunsId =
  os.deleteV1ProjectsProjectInstancesInstanceBackupRunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceClone =
  os.postV1ProjectsProjectInstancesInstanceClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceConnectSettings =
  os.getV1ProjectsProjectInstancesInstanceConnectSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceCreateEphemeral =
  os.postV1ProjectsProjectInstancesInstanceCreateEphemeral.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceDatabases =
  os.getV1ProjectsProjectInstancesInstanceDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceDatabases =
  os.postV1ProjectsProjectInstancesInstanceDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceDatabasesDatabase =
  os.getV1ProjectsProjectInstancesInstanceDatabasesDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsProjectInstancesInstanceDatabasesDatabase =
  os.putV1ProjectsProjectInstancesInstanceDatabasesDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase =
  os.deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabase =
  os.patchV1ProjectsProjectInstancesInstanceDatabasesDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceDemote =
  os.postV1ProjectsProjectInstancesInstanceDemote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceDemoteMaster =
  os.postV1ProjectsProjectInstancesInstanceDemoteMaster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceExport =
  os.postV1ProjectsProjectInstancesInstanceExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceFailover =
  os.postV1ProjectsProjectInstancesInstanceFailover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig =
  os.getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime =
  os.getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceImport =
  os.postV1ProjectsProjectInstancesInstanceImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceListServerCas =
  os.getV1ProjectsProjectInstancesInstanceListServerCas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstancePerformDiskShrink =
  os.postV1ProjectsProjectInstancesInstancePerformDiskShrink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstancePromoteReplica =
  os.postV1ProjectsProjectInstancesInstancePromoteReplica.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceReencrypt =
  os.postV1ProjectsProjectInstancesInstanceReencrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenance =
  os.postV1ProjectsProjectInstancesInstanceRescheduleMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceResetReplicaSize =
  os.postV1ProjectsProjectInstancesInstanceResetReplicaSize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceResetSslConfig =
  os.postV1ProjectsProjectInstancesInstanceResetSslConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceRestart =
  os.postV1ProjectsProjectInstancesInstanceRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceRestoreBackup =
  os.postV1ProjectsProjectInstancesInstanceRestoreBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceRotateServerCa =
  os.postV1ProjectsProjectInstancesInstanceRotateServerCa.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceSslCerts =
  os.getV1ProjectsProjectInstancesInstanceSslCerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceSslCerts =
  os.postV1ProjectsProjectInstancesInstanceSslCerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint =
  os.getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint =
  os.deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ProjectsProjectInstancesInstanceStartExternalSync =
  os.postV1ProjectsProjectInstancesInstanceStartExternalSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceStartReplica =
  os.postV1ProjectsProjectInstancesInstanceStartReplica.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceStopReplica =
  os.postV1ProjectsProjectInstancesInstanceStopReplica.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceSwitchover =
  os.postV1ProjectsProjectInstancesInstanceSwitchover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceTruncateLog =
  os.postV1ProjectsProjectInstancesInstanceTruncateLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceUsers =
  os.getV1ProjectsProjectInstancesInstanceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceUsers =
  os.postV1ProjectsProjectInstancesInstanceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsProjectInstancesInstanceUsers =
  os.putV1ProjectsProjectInstancesInstanceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsProjectInstancesInstanceUsers =
  os.deleteV1ProjectsProjectInstancesInstanceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectInstancesInstanceUsersName =
  os.getV1ProjectsProjectInstancesInstanceUsersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings =
  os.postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert =
  os.postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectOperations = os.getV1ProjectsProjectOperations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectOperationsOperation =
  os.getV1ProjectsProjectOperationsOperation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectOperationsOperationCancel =
  os.postV1ProjectsProjectOperationsOperationCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsProjectTiers = os.getV1ProjectsProjectTiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
