import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateReplaceRootVolumeTask = os.getActionCreateReplaceRootVolumeTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateReplaceRootVolumeTask =
  os.postActionCreateReplaceRootVolumeTask.handler(async ({ input }) => { throw new Error('Not implemented') })
