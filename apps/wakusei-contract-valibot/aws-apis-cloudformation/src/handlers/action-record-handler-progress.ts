import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRecordHandlerProgress = os.getActionRecordHandlerProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRecordHandlerProgress = os.postActionRecordHandlerProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
