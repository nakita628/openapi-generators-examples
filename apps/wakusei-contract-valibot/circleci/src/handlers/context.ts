import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContext = os.getContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContext = os.postContext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContextContextId = os.getContextContextId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContextContextId = os.deleteContextContextId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContextContextIdEnvironmentVariable =
  os.getContextContextIdEnvironmentVariable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContextContextIdEnvironmentVariableEnvVarName =
  os.putContextContextIdEnvironmentVariableEnvVarName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContextContextIdEnvironmentVariableEnvVarName =
  os.deleteContextContextIdEnvironmentVariableEnvVarName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContextContextIdRestrictions = os.getContextContextIdRestrictions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postContextContextIdRestrictions = os.postContextContextIdRestrictions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteContextContextIdRestrictionsRestrictionId =
  os.deleteContextContextIdRestrictionsRestrictionId.handler(async ({ input }) => { throw new Error('Not implemented') })
