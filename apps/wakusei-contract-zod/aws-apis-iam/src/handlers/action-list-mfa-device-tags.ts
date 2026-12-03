import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListMFADeviceTags = os.getActionListMFADeviceTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListMFADeviceTags = os.postActionListMFADeviceTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
