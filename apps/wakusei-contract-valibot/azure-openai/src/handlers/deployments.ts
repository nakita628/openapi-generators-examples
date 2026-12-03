import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDeploymentsDeploymentIdChatCompletions =
  os.postDeploymentsDeploymentIdChatCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
