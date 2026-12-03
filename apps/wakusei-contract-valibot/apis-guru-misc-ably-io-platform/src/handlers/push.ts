import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPushChannelSubscriptions = os.getPushChannelSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPushChannelSubscriptions = os.postPushChannelSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePushChannelSubscriptions = os.deletePushChannelSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPushChannels = os.getPushChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPushDeviceRegistrations = os.getPushDeviceRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPushDeviceRegistrations = os.postPushDeviceRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePushDeviceRegistrations = os.deletePushDeviceRegistrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPushDeviceRegistrationsDeviceId = os.getPushDeviceRegistrationsDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPushDeviceRegistrationsDeviceId = os.putPushDeviceRegistrationsDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePushDeviceRegistrationsDeviceId =
  os.deletePushDeviceRegistrationsDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPushDeviceRegistrationsDeviceId = os.patchPushDeviceRegistrationsDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPushDeviceRegistrationsDeviceIdResetUpdateToken =
  os.getPushDeviceRegistrationsDeviceIdResetUpdateToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPushPublish = os.postPushPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
