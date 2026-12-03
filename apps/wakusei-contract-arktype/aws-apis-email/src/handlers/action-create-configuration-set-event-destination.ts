import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateConfigurationSetEventDestination =
  os.getActionCreateConfigurationSetEventDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateConfigurationSetEventDestination =
  os.postActionCreateConfigurationSetEventDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
