import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVariables = os.getVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVariables = os.postVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariablesVariableKey = os.getVariablesVariableKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVariablesVariableKey = os.deleteVariablesVariableKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVariablesVariableKey = os.patchVariablesVariableKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
