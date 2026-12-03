import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScripts = os.getScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScripts = os.postScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsScriptId = os.getScriptsScriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScriptsScriptId = os.putScriptsScriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScriptsScriptId = os.deleteScriptsScriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
