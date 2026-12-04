import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionsGroup = os.getSubscriptionsGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsGroupList = os.getSubscriptionsGroupList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsGroupNextPurchaseDateStr =
  os.getSubscriptionsGroupNextPurchaseDateStr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsGroupSimulateGroupId = os.getSubscriptionsGroupSimulateGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsGroupGroupId = os.getSubscriptionsGroupGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsGroupGroupId = os.patchSubscriptionsGroupGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsGroupGroupIdAdditem = os.postSubscriptionsGroupGroupIdAdditem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsGroupGroupIdAddresses =
  os.getSubscriptionsGroupGroupIdAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsGroupGroupIdAddresses =
  os.postSubscriptionsGroupGroupIdAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSubscriptionsGroupGroupIdCancel = os.patchSubscriptionsGroupGroupIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsGroupGroupIdConfig = os.getSubscriptionsGroupGroupIdConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsGroupGroupIdConversationMessage =
  os.getSubscriptionsGroupGroupIdConversationMessage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsGroupGroupIdFrequencyOptions =
  os.getSubscriptionsGroupGroupIdFrequencyOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsGroupGroupIdPaymentSystems =
  os.getSubscriptionsGroupGroupIdPaymentSystems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsGroupGroupIdWillCreate =
  os.getSubscriptionsGroupGroupIdWillCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsGroupGroupidInstancesInstanceIdRetry =
  os.postSubscriptionsGroupGroupidInstancesInstanceIdRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
