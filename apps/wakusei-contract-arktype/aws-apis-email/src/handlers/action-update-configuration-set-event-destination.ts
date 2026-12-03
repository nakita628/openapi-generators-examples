import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateConfigurationSetEventDestination =
  os.getActionUpdateConfigurationSetEventDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateConfigurationSetEventDestination =
  os.postActionUpdateConfigurationSetEventDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
