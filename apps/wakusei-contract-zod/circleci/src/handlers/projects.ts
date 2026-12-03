import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectsProjectIdPipelineDefinitions =
  os.getProjectsProjectIdPipelineDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsProjectIdPipelineDefinitions =
  os.postProjectsProjectIdPipelineDefinitions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionId =
  os.getProjectsProjectIdPipelineDefinitionsPipelineDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId =
  os.deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId =
  os.patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers =
  os.getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers =
  os.postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getProjectsProjectIdTriggersTriggerId =
  os.getProjectsProjectIdTriggersTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectIdTriggersTriggerId =
  os.deleteProjectsProjectIdTriggersTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProjectsProjectIdTriggersTriggerId =
  os.patchProjectsProjectIdTriggersTriggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsProjectIdRollback = os.postProjectsProjectIdRollback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
