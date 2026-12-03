import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrint = os.getPrint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrint = os.patchPrint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintConnectors = os.getPrintConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintConnectors = os.postPrintConnectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintConnectorsCount = os.getPrintConnectorsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintConnectorsPrintConnectorId = os.getPrintConnectorsPrintConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrintConnectorsPrintConnectorId =
  os.deletePrintConnectorsPrintConnectorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrintConnectorsPrintConnectorId = os.patchPrintConnectorsPrintConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintOperations = os.getPrintOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintOperations = os.postPrintOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintOperationsCount = os.getPrintOperationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintOperationsPrintOperationId = os.getPrintOperationsPrintOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrintOperationsPrintOperationId =
  os.deletePrintOperationsPrintOperationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrintOperationsPrintOperationId = os.patchPrintOperationsPrintOperationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintPrinters = os.getPrintPrinters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintPrinters = os.postPrintPrinters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersCount = os.getPrintPrintersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintPrintersMicrosoftGraphCreate =
  os.postPrintPrintersMicrosoftGraphCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterId = os.getPrintPrintersPrinterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrintPrintersPrinterId = os.deletePrintPrintersPrinterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPrintPrintersPrinterId = os.patchPrintPrintersPrinterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintPrintersPrinterIdConnectors = os.getPrintPrintersPrinterIdConnectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintPrintersPrinterIdConnectorsCount =
  os.getPrintPrintersPrinterIdConnectorsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdConnectorsPrintConnectorId =
  os.getPrintPrintersPrinterIdConnectorsPrintConnectorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults =
  os.postPrintPrintersPrinterIdMicrosoftGraphRestoreFactoryDefaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdShares = os.getPrintPrintersPrinterIdShares.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintPrintersPrinterIdSharesCount = os.getPrintPrintersPrinterIdSharesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintPrintersPrinterIdSharesPrinterShareId =
  os.getPrintPrintersPrinterIdSharesPrinterShareId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdTaskTriggers =
  os.getPrintPrintersPrinterIdTaskTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintPrintersPrinterIdTaskTriggers =
  os.postPrintPrintersPrinterIdTaskTriggers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdTaskTriggersCount =
  os.getPrintPrintersPrinterIdTaskTriggersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId =
  os.getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId =
  os.deletePrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId =
  os.patchPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition =
  os.getPrintPrintersPrinterIdTaskTriggersPrintTaskTriggerIdDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrintServices = os.getPrintServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintServices = os.postPrintServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintServicesCount = os.getPrintServicesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintServicesPrintServiceId = os.getPrintServicesPrintServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrintServicesPrintServiceId = os.deletePrintServicesPrintServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPrintServicesPrintServiceId = os.patchPrintServicesPrintServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintServicesPrintServiceIdEndpoints =
  os.getPrintServicesPrintServiceIdEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintServicesPrintServiceIdEndpoints =
  os.postPrintServicesPrintServiceIdEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintServicesPrintServiceIdEndpointsCount =
  os.getPrintServicesPrintServiceIdEndpointsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId =
  os.getPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId =
  os.deletePrintServicesPrintServiceIdEndpointsPrintServiceEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId =
  os.patchPrintServicesPrintServiceIdEndpointsPrintServiceEndpointId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrintShares = os.getPrintShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintShares = os.postPrintShares.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesCount = os.getPrintSharesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareId = os.getPrintSharesPrinterShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrintSharesPrinterShareId = os.deletePrintSharesPrinterShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPrintSharesPrinterShareId = os.patchPrintSharesPrinterShareId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintSharesPrinterShareIdAllowedGroups =
  os.getPrintSharesPrinterShareIdAllowedGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdAllowedGroupsCount =
  os.getPrintSharesPrinterShareIdAllowedGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdAllowedGroupsRef =
  os.getPrintSharesPrinterShareIdAllowedGroupsRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintSharesPrinterShareIdAllowedGroupsRef =
  os.postPrintSharesPrinterShareIdAllowedGroupsRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef =
  os.deletePrintSharesPrinterShareIdAllowedGroupsGroupIdRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdAllowedUsers =
  os.getPrintSharesPrinterShareIdAllowedUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdAllowedUsersCount =
  os.getPrintSharesPrinterShareIdAllowedUsersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdAllowedUsersRef =
  os.getPrintSharesPrinterShareIdAllowedUsersRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintSharesPrinterShareIdAllowedUsersRef =
  os.postPrintSharesPrinterShareIdAllowedUsersRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintSharesPrinterShareIdAllowedUsersUserIdRef =
  os.deletePrintSharesPrinterShareIdAllowedUsersUserIdRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintSharesPrinterShareIdPrinter = os.getPrintSharesPrinterShareIdPrinter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintTaskDefinitions = os.getPrintTaskDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintTaskDefinitions = os.postPrintTaskDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintTaskDefinitionsCount = os.getPrintTaskDefinitionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrintTaskDefinitionsPrintTaskDefinitionId =
  os.getPrintTaskDefinitionsPrintTaskDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintTaskDefinitionsPrintTaskDefinitionId =
  os.deletePrintTaskDefinitionsPrintTaskDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPrintTaskDefinitionsPrintTaskDefinitionId =
  os.patchPrintTaskDefinitionsPrintTaskDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasks =
  os.getPrintTaskDefinitionsPrintTaskDefinitionIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPrintTaskDefinitionsPrintTaskDefinitionIdTasks =
  os.postPrintTaskDefinitionsPrintTaskDefinitionIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount =
  os.getPrintTaskDefinitionsPrintTaskDefinitionIdTasksCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId =
  os.getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId =
  os.deletePrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId =
  os.patchPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition =
  os.getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdDefinition.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger =
  os.getPrintTaskDefinitionsPrintTaskDefinitionIdTasksPrintTaskIdTrigger.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
