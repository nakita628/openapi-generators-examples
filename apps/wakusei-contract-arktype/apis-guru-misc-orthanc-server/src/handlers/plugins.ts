import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlugins = os.getPlugins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsExplorerJs = os.getPluginsExplorerJs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPluginsId = os.getPluginsId.handler(async ({ input }) => { throw new Error('Not implemented') })
