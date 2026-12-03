import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScriptsId = os.getScriptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScriptsId = os.postScriptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScriptsId = os.putScriptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScriptsId = os.deleteScriptsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScriptsIdContext = os.postScriptsIdContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScriptsIdContext = os.putScriptsIdContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsPainlessExecute = os.getScriptsPainlessExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScriptsPainlessExecute = os.postScriptsPainlessExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
