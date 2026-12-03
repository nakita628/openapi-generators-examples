import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Processes = os.getV1Processes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProcessesListScriptProcesses = os.getV1ProcessesListScriptProcesses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Projects = os.postV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsScriptId = os.getV1ProjectsScriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsScriptIdContent = os.getV1ProjectsScriptIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsScriptIdContent = os.putV1ProjectsScriptIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsScriptIdDeployments = os.getV1ProjectsScriptIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsScriptIdDeployments = os.postV1ProjectsScriptIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsScriptIdDeploymentsDeploymentId =
  os.getV1ProjectsScriptIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsScriptIdDeploymentsDeploymentId =
  os.putV1ProjectsScriptIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsScriptIdDeploymentsDeploymentId =
  os.deleteV1ProjectsScriptIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsScriptIdMetrics = os.getV1ProjectsScriptIdMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsScriptIdVersions = os.getV1ProjectsScriptIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsScriptIdVersions = os.postV1ProjectsScriptIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsScriptIdVersionsVersionNumber =
  os.getV1ProjectsScriptIdVersionsVersionNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ScriptsScriptIdRun = os.postV1ScriptsScriptIdRun.handler(async ({ input }) => { throw new Error('Not implemented') })
