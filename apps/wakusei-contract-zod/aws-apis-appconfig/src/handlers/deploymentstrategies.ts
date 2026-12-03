import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeploymentstrategies = os.getDeploymentstrategies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeploymentstrategies = os.postDeploymentstrategies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeploymentstrategiesDeploymentStrategyId =
  os.getDeploymentstrategiesDeploymentStrategyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDeploymentstrategiesDeploymentStrategyId =
  os.patchDeploymentstrategiesDeploymentStrategyId.handler(async ({ input }) => { throw new Error('Not implemented') })
