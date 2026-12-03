import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFunctions = os.getFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctions = os.postFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsRuntimes = os.getFunctionsRuntimes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsSpecifications = os.getFunctionsSpecifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFunctionsFunctionId = os.getFunctionsFunctionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFunctionsFunctionId = os.putFunctionsFunctionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFunctionsFunctionId = os.deleteFunctionsFunctionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchFunctionsFunctionIdDeployment = os.patchFunctionsFunctionIdDeployment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFunctionsFunctionIdDeployments = os.getFunctionsFunctionIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFunctionsFunctionIdDeployments = os.postFunctionsFunctionIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFunctionsFunctionIdDeploymentsDuplicate =
  os.postFunctionsFunctionIdDeploymentsDuplicate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctionsFunctionIdDeploymentsTemplate =
  os.postFunctionsFunctionIdDeploymentsTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFunctionsFunctionIdDeploymentsVcs =
  os.postFunctionsFunctionIdDeploymentsVcs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsFunctionIdDeploymentsDeploymentId =
  os.getFunctionsFunctionIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFunctionsFunctionIdDeploymentsDeploymentId =
  os.deleteFunctionsFunctionIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsFunctionIdDeploymentsDeploymentIdDownload =
  os.getFunctionsFunctionIdDeploymentsDeploymentIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFunctionsFunctionIdDeploymentsDeploymentIdStatus =
  os.patchFunctionsFunctionIdDeploymentsDeploymentIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsFunctionIdExecutions = os.getFunctionsFunctionIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFunctionsFunctionIdExecutions = os.postFunctionsFunctionIdExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFunctionsFunctionIdExecutionsExecutionId =
  os.getFunctionsFunctionIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFunctionsFunctionIdExecutionsExecutionId =
  os.deleteFunctionsFunctionIdExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFunctionsFunctionIdVariables = os.getFunctionsFunctionIdVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFunctionsFunctionIdVariables = os.postFunctionsFunctionIdVariables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFunctionsFunctionIdVariablesVariableId =
  os.getFunctionsFunctionIdVariablesVariableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFunctionsFunctionIdVariablesVariableId =
  os.putFunctionsFunctionIdVariablesVariableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFunctionsFunctionIdVariablesVariableId =
  os.deleteFunctionsFunctionIdVariablesVariableId.handler(async ({ input }) => { throw new Error('Not implemented') })
