import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConsumersTenant = os.getConsumersTenant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConsumersTenant = os.postConsumersTenant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumersTenantMeCommunicationPreferences =
  os.getConsumersTenantMeCommunicationPreferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConsumersTenantMeCommunicationPreferencesType =
  os.getConsumersTenantMeCommunicationPreferencesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConsumersTenantMeCommunicationPreferencesType =
  os.putConsumersTenantMeCommunicationPreferencesType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel =
  os.postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel =
  os.deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
