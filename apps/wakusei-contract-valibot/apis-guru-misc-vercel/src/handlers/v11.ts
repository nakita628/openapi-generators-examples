import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV11DeploymentsDeploymentIdBuilds = os.getV11DeploymentsDeploymentIdBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
