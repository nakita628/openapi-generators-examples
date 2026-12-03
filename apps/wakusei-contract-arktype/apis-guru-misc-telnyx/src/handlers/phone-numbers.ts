import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumbers = os.getPhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersCsvDownloads = os.getPhoneNumbersCsvDownloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPhoneNumbersCsvDownloads = os.postPhoneNumbersCsvDownloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPhoneNumbersCsvDownloadsId = os.getPhoneNumbersCsvDownloadsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPhoneNumbersInboundChannels = os.getPhoneNumbersInboundChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPhoneNumbersInboundChannels = os.patchPhoneNumbersInboundChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPhoneNumbersJobs = os.getPhoneNumbersJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersJobsDeletePhoneNumbers =
  os.postPhoneNumbersJobsDeletePhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersJobsUpdateEmergencySettings =
  os.postPhoneNumbersJobsUpdateEmergencySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersJobsUpdatePhoneNumbers =
  os.postPhoneNumbersJobsUpdatePhoneNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersJobsId = os.getPhoneNumbersJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersMessaging = os.getPhoneNumbersMessaging.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersVoice = os.getPhoneNumbersVoice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersId = os.getPhoneNumbersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePhoneNumbersId = os.deletePhoneNumbersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPhoneNumbersId = os.patchPhoneNumbersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPhoneNumbersIdActionsEnableEmergency =
  os.postPhoneNumbersIdActionsEnableEmergency.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPhoneNumbersIdMessaging = os.getPhoneNumbersIdMessaging.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPhoneNumbersIdMessaging = os.patchPhoneNumbersIdMessaging.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPhoneNumbersIdVoice = os.getPhoneNumbersIdVoice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPhoneNumbersIdVoice = os.patchPhoneNumbersIdVoice.handler(async ({ input }) => { throw new Error('Not implemented') })
