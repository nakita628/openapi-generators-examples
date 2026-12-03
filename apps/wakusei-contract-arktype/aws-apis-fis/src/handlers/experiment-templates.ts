import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExperimentTemplates = os.getExperimentTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExperimentTemplates = os.postExperimentTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExperimentTemplatesId = os.getExperimentTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExperimentTemplatesId = os.deleteExperimentTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchExperimentTemplatesId = os.patchExperimentTemplatesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
