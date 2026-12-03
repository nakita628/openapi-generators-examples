import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putApiAccessToken = os.putApiAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAccountLogin = os.getApiAccountLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiAccountLogin = os.postApiAccountLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiActions = os.postApiActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiActionsId = os.getApiActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiAdditionalDeviceInformationId = os.getApiAdditionalDeviceInformationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCustomDevice = os.getApiCustomDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCustomDevice = os.postApiCustomDevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCustomDeviceId = os.getApiCustomDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDeviceBySerial = os.getApiDeviceBySerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDevices = os.getApiDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDevices = os.postApiDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDevicesId = os.getApiDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiDevicesId = os.putApiDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDevicesByEnergy = os.getApiDevicesByEnergy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDevicesBySubType = os.getApiDevicesBySubType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFastSendDeviceValuesId = os.getApiFastSendDeviceValuesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiFolderId = os.getApiFolderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFolderMenu = os.getApiFolderMenu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFolderMenu = os.postApiFolderMenu.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiHealth = os.getApiHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMBus = os.postApiMBus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiMeterFolderInformation = os.postApiMeterFolderInformation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMeterFolderInformationId = os.getApiMeterFolderInformationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiMeterValuesId = os.getApiMeterValuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiRegisterForRealtimeApi = os.getApiRegisterForRealtimeApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiRegisterForRealtimeApi = os.postApiRegisterForRealtimeApi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiRegisterForRealtimeApiId = os.deleteApiRegisterForRealtimeApiId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSmartMeDeviceConfiguration = os.postApiSmartMeDeviceConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSmartMeDeviceConfigurationId = os.getApiSmartMeDeviceConfigurationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSubUser = os.postApiSubUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubUserId = os.getApiSubUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSubUserId = os.deleteApiSubUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUser = os.getApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiUser = os.deleteApiUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiValuesId = os.getApiValuesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiValuesInPastId = os.getApiValuesInPastId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiValuesInPastMultipleId = os.getApiValuesInPastMultipleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualBillingMeterActive = os.getApiVirtualBillingMeterActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiVirtualBillingMeterActive = os.postApiVirtualBillingMeterActive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiVirtualBillingMeterDeactivate = os.postApiVirtualBillingMeterDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualBillingMeters = os.getApiVirtualBillingMeters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualMeterCalculateFormula = os.getApiVirtualMeterCalculateFormula.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualTariff = os.getApiVirtualTariff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVirtualTariffId = os.getApiVirtualTariffId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVirtualTariffConsumption = os.getApiVirtualTariffConsumption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualTariffsForPropertyId = os.getApiVirtualTariffsForPropertyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiVirtualTariffsStatusForPropertyId =
  os.getApiVirtualTariffsStatusForPropertyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFolderAssign = os.postApiFolderAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiFolderSettingsId = os.getApiFolderSettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiFolderSettingsId = os.postApiFolderSettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFolderSettingsId = os.deleteApiFolderSettingsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiFolderUserAssign = os.postApiFolderUserAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiFolderUserAssign = os.deleteApiFolderUserAssign.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOauthAuthorize = os.getApiOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOauthAuthorize = os.postApiOauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPico = os.getApiPico.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPicoChargingId = os.getApiPicoChargingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPicoHistoryId = os.getApiPicoHistoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPicoLoadmanagementgroup = os.getApiPicoLoadmanagementgroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPicoLoadmanagementgroupCurrentSerial =
  os.postApiPicoLoadmanagementgroupCurrentSerial.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPicoLoadmanagementgroupId = os.getApiPicoLoadmanagementgroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPicoSettingsId = os.getApiPicoSettingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPicoTryenablecablelockId = os.postApiPicoTryenablecablelockId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
