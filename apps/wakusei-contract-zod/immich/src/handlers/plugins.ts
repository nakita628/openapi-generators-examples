import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlugins = os.getPlugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsMethods = os.getPluginsMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsTemplates = os.getPluginsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsId = os.getPluginsId.handler(async ({ input }) => { throw new Error('Not implemented') })
