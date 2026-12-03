import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScriptsHubGetPath = os.getScriptsHubGetPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsHubGetFullPath = os.getScriptsHubGetFullPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsHubPickPath = os.getScriptsHubPickPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsHubTop = os.getScriptsHubTop.handler(async ({ input }) => { throw new Error('Not implemented') })
