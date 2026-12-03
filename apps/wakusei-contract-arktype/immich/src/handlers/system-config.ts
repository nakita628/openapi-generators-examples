import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemConfig = os.getSystemConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemConfig = os.putSystemConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemConfigDefaults = os.getSystemConfigDefaults.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemConfigStorageTemplateOptions =
  os.getSystemConfigStorageTemplateOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
