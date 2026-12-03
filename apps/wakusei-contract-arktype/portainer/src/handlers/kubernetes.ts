import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKubernetesIdApplications = os.getKubernetesIdApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdApplicationsCount = os.getKubernetesIdApplicationsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdClusterRoleBindingsDelete =
  os.postKubernetesIdClusterRoleBindingsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdClusterRolesDelete = os.postKubernetesIdClusterRolesDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdClusterrolebindings = os.getKubernetesIdClusterrolebindings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdClusterroles = os.getKubernetesIdClusterroles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdConfigmaps = os.getKubernetesIdConfigmaps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdConfigmapsCount = os.getKubernetesIdConfigmapsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdCronJobs = os.getKubernetesIdCronJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdCronJobsDelete = os.postKubernetesIdCronJobsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdDashboard = os.getKubernetesIdDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdDeployments = os.getKubernetesIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdDescribe = os.getKubernetesIdDescribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdEvents = os.getKubernetesIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdIngressclasses = os.getKubernetesIdIngressclasses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdIngresscontrollers = os.getKubernetesIdIngresscontrollers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putKubernetesIdIngresscontrollers = os.putKubernetesIdIngresscontrollers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdIngresses = os.getKubernetesIdIngresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdIngressesCount = os.getKubernetesIdIngressesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdIngressesDelete = os.postKubernetesIdIngressesDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdJobs = os.getKubernetesIdJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdJobsDelete = os.postKubernetesIdJobsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdManifestsDryRun = os.postKubernetesIdManifestsDryRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdMaxResourceLimits = os.getKubernetesIdMaxResourceLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdMetricsApplicationsResources =
  os.getKubernetesIdMetricsApplicationsResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdMetricsNodes = os.getKubernetesIdMetricsNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdMetricsNodesName = os.getKubernetesIdMetricsNodesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdMetricsPodsNamespaceName =
  os.getKubernetesIdMetricsPodsNamespaceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdMetricsPodsNamespaceNamespace =
  os.getKubernetesIdMetricsPodsNamespaceNamespace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespaces = os.getKubernetesIdNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdNamespaces = os.postKubernetesIdNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putKubernetesIdNamespaces = os.putKubernetesIdNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteKubernetesIdNamespaces = os.deleteKubernetesIdNamespaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdNamespacesNamespace = os.getKubernetesIdNamespacesNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putKubernetesIdNamespacesNamespace = os.putKubernetesIdNamespacesNamespace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdNamespacesNamespaceConfigmaps =
  os.postKubernetesIdNamespacesNamespaceConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceConfigmapsConfigmap =
  os.getKubernetesIdNamespacesNamespaceConfigmapsConfigmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceConfigmapsConfigmap =
  os.putKubernetesIdNamespacesNamespaceConfigmapsConfigmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap =
  os.deleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceDeployments =
  os.getKubernetesIdNamespacesNamespaceDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespaceDeployments =
  os.postKubernetesIdNamespacesNamespaceDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceDeploymentsName =
  os.getKubernetesIdNamespacesNamespaceDeploymentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceDeploymentsName =
  os.putKubernetesIdNamespacesNamespaceDeploymentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKubernetesIdNamespacesNamespaceDeploymentsName =
  os.deleteKubernetesIdNamespacesNamespaceDeploymentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchKubernetesIdNamespacesNamespaceDeploymentsName =
  os.patchKubernetesIdNamespacesNamespaceDeploymentsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespaceDeploymentsNameRollback =
  os.postKubernetesIdNamespacesNamespaceDeploymentsNameRollback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceDeploymentsNameScale =
  os.putKubernetesIdNamespacesNamespaceDeploymentsNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceEvents =
  os.getKubernetesIdNamespacesNamespaceEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceIngresscontrollers =
  os.getKubernetesIdNamespacesNamespaceIngresscontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceIngresscontrollers =
  os.putKubernetesIdNamespacesNamespaceIngresscontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceIngresses =
  os.getKubernetesIdNamespacesNamespaceIngresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespaceIngresses =
  os.postKubernetesIdNamespacesNamespaceIngresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceIngresses =
  os.putKubernetesIdNamespacesNamespaceIngresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceIngressesIngress =
  os.getKubernetesIdNamespacesNamespaceIngressesIngress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespacePersistentVolumeClaims =
  os.getKubernetesIdNamespacesNamespacePersistentVolumeClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespacePersistentVolumeClaims =
  os.postKubernetesIdNamespacesNamespacePersistentVolumeClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName =
  os.getKubernetesIdNamespacesNamespacePersistentVolumeClaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespacePods =
  os.getKubernetesIdNamespacesNamespacePods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKubernetesIdNamespacesNamespacePodsName =
  os.deleteKubernetesIdNamespacesNamespacePodsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespacePodsNameLog =
  os.getKubernetesIdNamespacesNamespacePodsNameLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespacePodsNameRestart =
  os.postKubernetesIdNamespacesNamespacePodsNameRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceReplicasets =
  os.getKubernetesIdNamespacesNamespaceReplicasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceResourceQuotas =
  os.getKubernetesIdNamespacesNamespaceResourceQuotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespaceSecrets =
  os.postKubernetesIdNamespacesNamespaceSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceSecretsSecret =
  os.getKubernetesIdNamespacesNamespaceSecretsSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceSecretsSecret =
  os.putKubernetesIdNamespacesNamespaceSecretsSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKubernetesIdNamespacesNamespaceSecretsSecret =
  os.deleteKubernetesIdNamespacesNamespaceSecretsSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceServiceAccountsName =
  os.getKubernetesIdNamespacesNamespaceServiceAccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets =
  os.putKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getKubernetesIdNamespacesNamespaceServices =
  os.getKubernetesIdNamespacesNamespaceServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNamespacesNamespaceServices =
  os.postKubernetesIdNamespacesNamespaceServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceServices =
  os.putKubernetesIdNamespacesNamespaceServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdNamespacesNamespaceSystem =
  os.putKubernetesIdNamespacesNamespaceSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesNamespaceVolumes =
  os.getKubernetesIdNamespacesNamespaceVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdNamespacesCount = os.getKubernetesIdNamespacesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdNodes = os.getKubernetesIdNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdNodesNameDrain = os.postKubernetesIdNodesNameDrain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdNodesLimits = os.getKubernetesIdNodesLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdPersistentVolumeClaims =
  os.getKubernetesIdPersistentVolumeClaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdPersistentVolumeClaimsDelete =
  os.postKubernetesIdPersistentVolumeClaimsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdPersistentVolumeClaimsResize =
  os.putKubernetesIdPersistentVolumeClaimsResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdPersistentVolumes = os.getKubernetesIdPersistentVolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdPersistentVolumesName = os.getKubernetesIdPersistentVolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdPersistentVolumesDelete =
  os.postKubernetesIdPersistentVolumesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKubernetesIdPersistentVolumesReclaimPolicy =
  os.putKubernetesIdPersistentVolumesReclaimPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdPods = os.getKubernetesIdPods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdRbacEnabled = os.getKubernetesIdRbacEnabled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdRoleBindingsDelete = os.postKubernetesIdRoleBindingsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdRolebindings = os.getKubernetesIdRolebindings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdRoles = os.getKubernetesIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdRolesDelete = os.postKubernetesIdRolesDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdSecrets = os.getKubernetesIdSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdSecretsCount = os.getKubernetesIdSecretsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdServiceAccountsDelete =
  os.postKubernetesIdServiceAccountsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdServiceaccounts = os.getKubernetesIdServiceaccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdServices = os.getKubernetesIdServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdServicesCount = os.getKubernetesIdServicesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKubernetesIdServicesDelete = os.postKubernetesIdServicesDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdStorageClasses = os.getKubernetesIdStorageClasses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdStorageClassesName = os.getKubernetesIdStorageClassesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putKubernetesIdStorageClassesNameDefault =
  os.putKubernetesIdStorageClassesNameDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKubernetesIdStorageClassesDelete = os.postKubernetesIdStorageClassesDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesIdVersion = os.getKubernetesIdVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdVolumes = os.getKubernetesIdVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdVolumesNamespaceVolume =
  os.getKubernetesIdVolumesNamespaceVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKubernetesIdVolumesCount = os.getKubernetesIdVolumesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKubernetesConfig = os.getKubernetesConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
