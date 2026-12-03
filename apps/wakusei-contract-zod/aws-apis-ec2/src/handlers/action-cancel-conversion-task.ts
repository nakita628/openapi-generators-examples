import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelConversionTask = os.getActionCancelConversionTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelConversionTask = os.postActionCancelConversionTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
