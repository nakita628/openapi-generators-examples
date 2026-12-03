import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversationsModels = os.getConversationsModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversationsModels = os.postConversationsModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversationsModelsModelId = os.getConversationsModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversationsModelsModelId = os.putConversationsModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversationsModelsModelId = os.deleteConversationsModelsModelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
