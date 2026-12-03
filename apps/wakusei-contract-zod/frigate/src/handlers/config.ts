import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfigSchemaJson = os.getConfigSchemaJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfig = os.getConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigRawPaths = os.getConfigRawPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigRaw = os.getConfigRaw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfigSave = os.postConfigSave.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConfigSet = os.putConfigSet.handler(async ({ input }) => { throw new Error('Not implemented') })
