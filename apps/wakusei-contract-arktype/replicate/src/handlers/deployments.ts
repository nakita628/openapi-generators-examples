import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeployments = os.getDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeployments = os.postDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeploymentsDeploymentOwnerDeploymentName =
  os.getDeploymentsDeploymentOwnerDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDeploymentsDeploymentOwnerDeploymentName =
  os.deleteDeploymentsDeploymentOwnerDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDeploymentsDeploymentOwnerDeploymentName =
  os.patchDeploymentsDeploymentOwnerDeploymentName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeploymentsDeploymentOwnerDeploymentNamePredictions =
  os.postDeploymentsDeploymentOwnerDeploymentNamePredictions.handler(async ({ input }) => { throw new Error('Not implemented') })
