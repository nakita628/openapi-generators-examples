import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNlSearchModels = os.getNlSearchModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNlSearchModels = os.postNlSearchModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNlSearchModelsModelId = os.getNlSearchModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putNlSearchModelsModelId = os.putNlSearchModelsModelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNlSearchModelsModelId = os.deleteNlSearchModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
