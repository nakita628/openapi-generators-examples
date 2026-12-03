import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSettingsBatchRequests = os.postSettingsBatchRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsListing = os.getSettingsListing.handler(async ({ input }) => { throw new Error('Not implemented') })
