import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuppressions = os.getSuppressions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuppressions = os.postSuppressions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuppressionsBatchAdd = os.postSuppressionsBatchAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuppressionsBatchRemove = os.postSuppressionsBatchRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSuppressionsSuppression = os.getSuppressionsSuppression.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSuppressionsSuppression = os.deleteSuppressionsSuppression.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
