import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFunctionsCompile = os.postFunctionsCompile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctionsDryruns = os.postFunctionsDryruns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsDryrunsId = os.getFunctionsDryrunsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctionsDeployments = os.postFunctionsDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsDeploymentsId = os.getFunctionsDeploymentsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
