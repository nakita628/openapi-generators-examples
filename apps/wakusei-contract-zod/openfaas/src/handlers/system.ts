import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemInfo = os.getSystemInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemAlert = os.postSystemAlert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemFunctions = os.getSystemFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemFunctions = os.postSystemFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemFunctions = os.putSystemFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSystemFunctions = os.deleteSystemFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemScaleFunctionFunctionName = os.postSystemScaleFunctionFunctionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemFunctionFunctionName = os.getSystemFunctionFunctionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemSecrets = os.getSystemSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemSecrets = os.postSystemSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemSecrets = os.putSystemSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSystemSecrets = os.deleteSystemSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemLogs = os.getSystemLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemNamespaces = os.getSystemNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
