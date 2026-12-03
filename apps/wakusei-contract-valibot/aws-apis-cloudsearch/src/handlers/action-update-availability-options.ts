import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateAvailabilityOptions = os.getActionUpdateAvailabilityOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateAvailabilityOptions = os.postActionUpdateAvailabilityOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
