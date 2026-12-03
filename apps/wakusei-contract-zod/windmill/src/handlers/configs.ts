import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfigsListWorkerGroups = os.getConfigsListWorkerGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConfigsGetName = os.getConfigsGetName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfigsUpdateName = os.postConfigsUpdateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConfigsUpdateName = os.deleteConfigsUpdateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsList = os.getConfigsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsListAutoscalingEventsWorkerGroup =
  os.getConfigsListAutoscalingEventsWorkerGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsAutoscalingDiagnosticsWorkerGroup =
  os.getConfigsAutoscalingDiagnosticsWorkerGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfigsAutoscalingRecordingWorkerGroup =
  os.postConfigsAutoscalingRecordingWorkerGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfigsTestAutoscalingWorkerGroup =
  os.postConfigsTestAutoscalingWorkerGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsNativeKubernetesAutoscalingHealthcheck =
  os.getConfigsNativeKubernetesAutoscalingHealthcheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsListAvailablePythonVersions =
  os.getConfigsListAvailablePythonVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsListAllWorkspaceDependencies =
  os.getConfigsListAllWorkspaceDependencies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigsListAllDedicatedWithDeps = os.getConfigsListAllDedicatedWithDeps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
