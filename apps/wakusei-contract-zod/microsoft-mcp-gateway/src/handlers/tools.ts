import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTools = os.getTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTools = os.postTools.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsName = os.getToolsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putToolsName = os.putToolsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteToolsName = os.deleteToolsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsNameStatus = os.getToolsNameStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getToolsNameLogs = os.getToolsNameLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
