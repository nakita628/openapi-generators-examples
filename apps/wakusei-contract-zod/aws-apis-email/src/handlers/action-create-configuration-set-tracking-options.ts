import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateConfigurationSetTrackingOptions =
  os.getActionCreateConfigurationSetTrackingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateConfigurationSetTrackingOptions =
  os.postActionCreateConfigurationSetTrackingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
