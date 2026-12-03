import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1 = os.getApiV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Componentstatuses = os.getApiV1Componentstatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ComponentstatusesName = os.getApiV1ComponentstatusesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Configmaps = os.getApiV1Configmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Endpoints = os.getApiV1Endpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Events = os.getApiV1Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Limitranges = os.getApiV1Limitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Namespaces = os.getApiV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Namespaces = os.postApiV1Namespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceBindings = os.postApiV1NamespacesNamespaceBindings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceConfigmaps =
  os.getApiV1NamespacesNamespaceConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceConfigmaps =
  os.postApiV1NamespacesNamespaceConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceConfigmaps =
  os.deleteApiV1NamespacesNamespaceConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceConfigmapsName =
  os.getApiV1NamespacesNamespaceConfigmapsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceConfigmapsName =
  os.putApiV1NamespacesNamespaceConfigmapsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceConfigmapsName =
  os.deleteApiV1NamespacesNamespaceConfigmapsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceConfigmapsName =
  os.patchApiV1NamespacesNamespaceConfigmapsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceEndpoints = os.getApiV1NamespacesNamespaceEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespaceEndpoints =
  os.postApiV1NamespacesNamespaceEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceEndpoints =
  os.deleteApiV1NamespacesNamespaceEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceEndpointsName =
  os.getApiV1NamespacesNamespaceEndpointsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceEndpointsName =
  os.putApiV1NamespacesNamespaceEndpointsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceEndpointsName =
  os.deleteApiV1NamespacesNamespaceEndpointsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceEndpointsName =
  os.patchApiV1NamespacesNamespaceEndpointsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceEvents = os.getApiV1NamespacesNamespaceEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespaceEvents = os.postApiV1NamespacesNamespaceEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NamespacesNamespaceEvents = os.deleteApiV1NamespacesNamespaceEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespaceEventsName =
  os.getApiV1NamespacesNamespaceEventsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceEventsName =
  os.putApiV1NamespacesNamespaceEventsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceEventsName =
  os.deleteApiV1NamespacesNamespaceEventsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceEventsName =
  os.patchApiV1NamespacesNamespaceEventsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceLimitranges =
  os.getApiV1NamespacesNamespaceLimitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceLimitranges =
  os.postApiV1NamespacesNamespaceLimitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceLimitranges =
  os.deleteApiV1NamespacesNamespaceLimitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceLimitrangesName =
  os.getApiV1NamespacesNamespaceLimitrangesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceLimitrangesName =
  os.putApiV1NamespacesNamespaceLimitrangesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceLimitrangesName =
  os.deleteApiV1NamespacesNamespaceLimitrangesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceLimitrangesName =
  os.patchApiV1NamespacesNamespaceLimitrangesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePersistentvolumeclaims =
  os.getApiV1NamespacesNamespacePersistentvolumeclaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePersistentvolumeclaims =
  os.postApiV1NamespacesNamespacePersistentvolumeclaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePersistentvolumeclaims =
  os.deleteApiV1NamespacesNamespacePersistentvolumeclaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePersistentvolumeclaimsName =
  os.getApiV1NamespacesNamespacePersistentvolumeclaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePersistentvolumeclaimsName =
  os.putApiV1NamespacesNamespacePersistentvolumeclaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePersistentvolumeclaimsName =
  os.deleteApiV1NamespacesNamespacePersistentvolumeclaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePersistentvolumeclaimsName =
  os.patchApiV1NamespacesNamespacePersistentvolumeclaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus =
  os.getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus =
  os.putApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus =
  os.patchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePods = os.getApiV1NamespacesNamespacePods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespacePods = os.postApiV1NamespacesNamespacePods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NamespacesNamespacePods = os.deleteApiV1NamespacesNamespacePods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNamespacePodsName = os.getApiV1NamespacesNamespacePodsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1NamespacesNamespacePodsName = os.putApiV1NamespacesNamespacePodsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NamespacesNamespacePodsName =
  os.deleteApiV1NamespacesNamespacePodsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsName =
  os.patchApiV1NamespacesNamespacePodsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameAttach =
  os.getApiV1NamespacesNamespacePodsNameAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameAttach =
  os.postApiV1NamespacesNamespacePodsNameAttach.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameBinding =
  os.postApiV1NamespacesNamespacePodsNameBinding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameDynamic =
  os.getApiV1NamespacesNamespacePodsNameDynamic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameDynamic =
  os.putApiV1NamespacesNamespacePodsNameDynamic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameDynamic =
  os.patchApiV1NamespacesNamespacePodsNameDynamic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameEphemeralcontainers =
  os.getApiV1NamespacesNamespacePodsNameEphemeralcontainers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameEphemeralcontainers =
  os.putApiV1NamespacesNamespacePodsNameEphemeralcontainers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameEphemeralcontainers =
  os.patchApiV1NamespacesNamespacePodsNameEphemeralcontainers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameEviction =
  os.postApiV1NamespacesNamespacePodsNameEviction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameExec =
  os.getApiV1NamespacesNamespacePodsNameExec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameExec =
  os.postApiV1NamespacesNamespacePodsNameExec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameLog =
  os.getApiV1NamespacesNamespacePodsNameLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNamePortforward =
  os.getApiV1NamespacesNamespacePodsNamePortforward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNamePortforward =
  os.postApiV1NamespacesNamespacePodsNamePortforward.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameProxy =
  os.getApiV1NamespacesNamespacePodsNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameProxy =
  os.postApiV1NamespacesNamespacePodsNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameProxy =
  os.putApiV1NamespacesNamespacePodsNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePodsNameProxy =
  os.deleteApiV1NamespacesNamespacePodsNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameProxy =
  os.patchApiV1NamespacesNamespacePodsNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameProxyPath =
  os.getApiV1NamespacesNamespacePodsNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodsNameProxyPath =
  os.postApiV1NamespacesNamespacePodsNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameProxyPath =
  os.putApiV1NamespacesNamespacePodsNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePodsNameProxyPath =
  os.deleteApiV1NamespacesNamespacePodsNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameProxyPath =
  os.patchApiV1NamespacesNamespacePodsNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameResize =
  os.getApiV1NamespacesNamespacePodsNameResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameResize =
  os.putApiV1NamespacesNamespacePodsNameResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameResize =
  os.patchApiV1NamespacesNamespacePodsNameResize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodsNameStatus =
  os.getApiV1NamespacesNamespacePodsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodsNameStatus =
  os.putApiV1NamespacesNamespacePodsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodsNameStatus =
  os.patchApiV1NamespacesNamespacePodsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodtemplates =
  os.getApiV1NamespacesNamespacePodtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespacePodtemplates =
  os.postApiV1NamespacesNamespacePodtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePodtemplates =
  os.deleteApiV1NamespacesNamespacePodtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespacePodtemplatesName =
  os.getApiV1NamespacesNamespacePodtemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespacePodtemplatesName =
  os.putApiV1NamespacesNamespacePodtemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespacePodtemplatesName =
  os.deleteApiV1NamespacesNamespacePodtemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespacePodtemplatesName =
  os.patchApiV1NamespacesNamespacePodtemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceReplicationcontrollers =
  os.getApiV1NamespacesNamespaceReplicationcontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceReplicationcontrollers =
  os.postApiV1NamespacesNamespaceReplicationcontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceReplicationcontrollers =
  os.deleteApiV1NamespacesNamespaceReplicationcontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceReplicationcontrollersName =
  os.getApiV1NamespacesNamespaceReplicationcontrollersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceReplicationcontrollersName =
  os.putApiV1NamespacesNamespaceReplicationcontrollersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceReplicationcontrollersName =
  os.deleteApiV1NamespacesNamespaceReplicationcontrollersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceReplicationcontrollersName =
  os.patchApiV1NamespacesNamespaceReplicationcontrollersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceReplicationcontrollersNameScale =
  os.getApiV1NamespacesNamespaceReplicationcontrollersNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceReplicationcontrollersNameScale =
  os.putApiV1NamespacesNamespaceReplicationcontrollersNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceReplicationcontrollersNameScale =
  os.patchApiV1NamespacesNamespaceReplicationcontrollersNameScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceReplicationcontrollersNameStatus =
  os.getApiV1NamespacesNamespaceReplicationcontrollersNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceReplicationcontrollersNameStatus =
  os.putApiV1NamespacesNamespaceReplicationcontrollersNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceReplicationcontrollersNameStatus =
  os.patchApiV1NamespacesNamespaceReplicationcontrollersNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceResourcequotas =
  os.getApiV1NamespacesNamespaceResourcequotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceResourcequotas =
  os.postApiV1NamespacesNamespaceResourcequotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceResourcequotas =
  os.deleteApiV1NamespacesNamespaceResourcequotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceResourcequotasName =
  os.getApiV1NamespacesNamespaceResourcequotasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceResourcequotasName =
  os.putApiV1NamespacesNamespaceResourcequotasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceResourcequotasName =
  os.deleteApiV1NamespacesNamespaceResourcequotasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceResourcequotasName =
  os.patchApiV1NamespacesNamespaceResourcequotasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceResourcequotasNameStatus =
  os.getApiV1NamespacesNamespaceResourcequotasNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceResourcequotasNameStatus =
  os.putApiV1NamespacesNamespaceResourcequotasNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceResourcequotasNameStatus =
  os.patchApiV1NamespacesNamespaceResourcequotasNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceSecrets = os.getApiV1NamespacesNamespaceSecrets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespaceSecrets = os.postApiV1NamespacesNamespaceSecrets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NamespacesNamespaceSecrets =
  os.deleteApiV1NamespacesNamespaceSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceSecretsName =
  os.getApiV1NamespacesNamespaceSecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceSecretsName =
  os.putApiV1NamespacesNamespaceSecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceSecretsName =
  os.deleteApiV1NamespacesNamespaceSecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceSecretsName =
  os.patchApiV1NamespacesNamespaceSecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServiceaccounts =
  os.getApiV1NamespacesNamespaceServiceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceServiceaccounts =
  os.postApiV1NamespacesNamespaceServiceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceServiceaccounts =
  os.deleteApiV1NamespacesNamespaceServiceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServiceaccountsName =
  os.getApiV1NamespacesNamespaceServiceaccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceServiceaccountsName =
  os.putApiV1NamespacesNamespaceServiceaccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceServiceaccountsName =
  os.deleteApiV1NamespacesNamespaceServiceaccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceServiceaccountsName =
  os.patchApiV1NamespacesNamespaceServiceaccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceServiceaccountsNameToken =
  os.postApiV1NamespacesNamespaceServiceaccountsNameToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServices = os.getApiV1NamespacesNamespaceServices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NamespacesNamespaceServices = os.postApiV1NamespacesNamespaceServices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NamespacesNamespaceServices =
  os.deleteApiV1NamespacesNamespaceServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServicesName =
  os.getApiV1NamespacesNamespaceServicesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceServicesName =
  os.putApiV1NamespacesNamespaceServicesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceServicesName =
  os.deleteApiV1NamespacesNamespaceServicesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceServicesName =
  os.patchApiV1NamespacesNamespaceServicesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServicesNameProxy =
  os.getApiV1NamespacesNamespaceServicesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceServicesNameProxy =
  os.postApiV1NamespacesNamespaceServicesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceServicesNameProxy =
  os.putApiV1NamespacesNamespaceServicesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceServicesNameProxy =
  os.deleteApiV1NamespacesNamespaceServicesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceServicesNameProxy =
  os.patchApiV1NamespacesNamespaceServicesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServicesNameProxyPath =
  os.getApiV1NamespacesNamespaceServicesNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NamespacesNamespaceServicesNameProxyPath =
  os.postApiV1NamespacesNamespaceServicesNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceServicesNameProxyPath =
  os.putApiV1NamespacesNamespaceServicesNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesNamespaceServicesNameProxyPath =
  os.deleteApiV1NamespacesNamespaceServicesNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceServicesNameProxyPath =
  os.patchApiV1NamespacesNamespaceServicesNameProxyPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesNamespaceServicesNameStatus =
  os.getApiV1NamespacesNamespaceServicesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNamespaceServicesNameStatus =
  os.putApiV1NamespacesNamespaceServicesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NamespacesNamespaceServicesNameStatus =
  os.patchApiV1NamespacesNamespaceServicesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NamespacesName = os.getApiV1NamespacesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesName = os.putApiV1NamespacesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NamespacesName = os.deleteApiV1NamespacesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1NamespacesName = os.patchApiV1NamespacesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NamespacesNameFinalize = os.putApiV1NamespacesNameFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NamespacesNameStatus = os.getApiV1NamespacesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1NamespacesNameStatus = os.putApiV1NamespacesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1NamespacesNameStatus = os.patchApiV1NamespacesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Nodes = os.getApiV1Nodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1Nodes = os.postApiV1Nodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1Nodes = os.deleteApiV1Nodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NodesName = os.getApiV1NodesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NodesName = os.putApiV1NodesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NodesName = os.deleteApiV1NodesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NodesName = os.patchApiV1NodesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NodesNameProxy = os.getApiV1NodesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1NodesNameProxy = os.postApiV1NodesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NodesNameProxy = os.putApiV1NodesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1NodesNameProxy = os.deleteApiV1NodesNameProxy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1NodesNameProxy = os.patchApiV1NodesNameProxy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1NodesNameProxyPath = os.getApiV1NodesNameProxyPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1NodesNameProxyPath = os.postApiV1NodesNameProxyPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1NodesNameProxyPath = os.putApiV1NodesNameProxyPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1NodesNameProxyPath = os.deleteApiV1NodesNameProxyPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1NodesNameProxyPath = os.patchApiV1NodesNameProxyPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1NodesNameStatus = os.getApiV1NodesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiV1NodesNameStatus = os.putApiV1NodesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiV1NodesNameStatus = os.patchApiV1NodesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Persistentvolumeclaims = os.getApiV1Persistentvolumeclaims.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Persistentvolumes = os.getApiV1Persistentvolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiV1Persistentvolumes = os.postApiV1Persistentvolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1Persistentvolumes = os.deleteApiV1Persistentvolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PersistentvolumesName = os.getApiV1PersistentvolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1PersistentvolumesName = os.putApiV1PersistentvolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiV1PersistentvolumesName = os.deleteApiV1PersistentvolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1PersistentvolumesName = os.patchApiV1PersistentvolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1PersistentvolumesNameStatus = os.getApiV1PersistentvolumesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiV1PersistentvolumesNameStatus = os.putApiV1PersistentvolumesNameStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiV1PersistentvolumesNameStatus =
  os.patchApiV1PersistentvolumesNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Pods = os.getApiV1Pods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Podtemplates = os.getApiV1Podtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Replicationcontrollers = os.getApiV1Replicationcontrollers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Resourcequotas = os.getApiV1Resourcequotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Secrets = os.getApiV1Secrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Serviceaccounts = os.getApiV1Serviceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Services = os.getApiV1Services.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchConfigmaps = os.getApiV1WatchConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchEndpoints = os.getApiV1WatchEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchEvents = os.getApiV1WatchEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchLimitranges = os.getApiV1WatchLimitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespaces = os.getApiV1WatchNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceConfigmaps =
  os.getApiV1WatchNamespacesNamespaceConfigmaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceConfigmapsName =
  os.getApiV1WatchNamespacesNamespaceConfigmapsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceEndpoints =
  os.getApiV1WatchNamespacesNamespaceEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceEndpointsName =
  os.getApiV1WatchNamespacesNamespaceEndpointsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceEvents =
  os.getApiV1WatchNamespacesNamespaceEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceEventsName =
  os.getApiV1WatchNamespacesNamespaceEventsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceLimitranges =
  os.getApiV1WatchNamespacesNamespaceLimitranges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceLimitrangesName =
  os.getApiV1WatchNamespacesNamespaceLimitrangesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespacePersistentvolumeclaims =
  os.getApiV1WatchNamespacesNamespacePersistentvolumeclaims.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespacePersistentvolumeclaimsName =
  os.getApiV1WatchNamespacesNamespacePersistentvolumeclaimsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespacePods = os.getApiV1WatchNamespacesNamespacePods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchNamespacesNamespacePodsName =
  os.getApiV1WatchNamespacesNamespacePodsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespacePodtemplates =
  os.getApiV1WatchNamespacesNamespacePodtemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespacePodtemplatesName =
  os.getApiV1WatchNamespacesNamespacePodtemplatesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceReplicationcontrollers =
  os.getApiV1WatchNamespacesNamespaceReplicationcontrollers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceReplicationcontrollersName =
  os.getApiV1WatchNamespacesNamespaceReplicationcontrollersName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceResourcequotas =
  os.getApiV1WatchNamespacesNamespaceResourcequotas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceResourcequotasName =
  os.getApiV1WatchNamespacesNamespaceResourcequotasName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceSecrets =
  os.getApiV1WatchNamespacesNamespaceSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceSecretsName =
  os.getApiV1WatchNamespacesNamespaceSecretsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceServiceaccounts =
  os.getApiV1WatchNamespacesNamespaceServiceaccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceServiceaccountsName =
  os.getApiV1WatchNamespacesNamespaceServiceaccountsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceServices =
  os.getApiV1WatchNamespacesNamespaceServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesNamespaceServicesName =
  os.getApiV1WatchNamespacesNamespaceServicesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNamespacesName = os.getApiV1WatchNamespacesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchNodes = os.getApiV1WatchNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchNodesName = os.getApiV1WatchNodesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchPersistentvolumeclaims = os.getApiV1WatchPersistentvolumeclaims.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchPersistentvolumes = os.getApiV1WatchPersistentvolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchPersistentvolumesName = os.getApiV1WatchPersistentvolumesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchPods = os.getApiV1WatchPods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchPodtemplates = os.getApiV1WatchPodtemplates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchReplicationcontrollers = os.getApiV1WatchReplicationcontrollers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchResourcequotas = os.getApiV1WatchResourcequotas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchSecrets = os.getApiV1WatchSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1WatchServiceaccounts = os.getApiV1WatchServiceaccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1WatchServices = os.getApiV1WatchServices.handler(async ({ input }) => { throw new Error('Not implemented') })
