import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeamsUsernamePipelinesConfigVariables =
  os.getTeamsUsernamePipelinesConfigVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeamsUsernamePipelinesConfigVariables =
  os.postTeamsUsernamePipelinesConfigVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsUsernamePipelinesConfigVariablesVariableUuid =
  os.getTeamsUsernamePipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsUsernamePipelinesConfigVariablesVariableUuid =
  os.putTeamsUsernamePipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsUsernamePipelinesConfigVariablesVariableUuid =
  os.deleteTeamsUsernamePipelinesConfigVariablesVariableUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsUsernameSearchCode = os.getTeamsUsernameSearchCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
