import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContracts = os.getContracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContracts = os.postContracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContractsCount = os.getContractsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsMicrosoftGraphGetAvailableExtensionProperties =
  os.postContractsMicrosoftGraphGetAvailableExtensionProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsMicrosoftGraphGetByIds = os.postContractsMicrosoftGraphGetByIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContractsMicrosoftGraphValidateProperties =
  os.postContractsMicrosoftGraphValidateProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContractsContractId = os.getContractsContractId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContractsContractId = os.deleteContractsContractId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchContractsContractId = os.patchContractsContractId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsContractIdMicrosoftGraphCheckMemberGroups =
  os.postContractsContractIdMicrosoftGraphCheckMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsContractIdMicrosoftGraphCheckMemberObjects =
  os.postContractsContractIdMicrosoftGraphCheckMemberObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsContractIdMicrosoftGraphGetMemberGroups =
  os.postContractsContractIdMicrosoftGraphGetMemberGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsContractIdMicrosoftGraphGetMemberObjects =
  os.postContractsContractIdMicrosoftGraphGetMemberObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContractsContractIdMicrosoftGraphRestore =
  os.postContractsContractIdMicrosoftGraphRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
