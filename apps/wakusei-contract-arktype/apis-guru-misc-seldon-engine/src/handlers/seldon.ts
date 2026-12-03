import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSeldonNamespaceDeploymentApiV10Feedback =
  os.postSeldonNamespaceDeploymentApiV10Feedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSeldonNamespaceDeploymentApiV10Predictions =
  os.postSeldonNamespaceDeploymentApiV10Predictions.handler(async ({ input }) => { throw new Error('Not implemented') })
