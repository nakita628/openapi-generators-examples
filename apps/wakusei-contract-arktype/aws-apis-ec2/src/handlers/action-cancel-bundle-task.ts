import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelBundleTask = os.getActionCancelBundleTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelBundleTask = os.postActionCancelBundleTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
