import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResyncMFADevice = os.getActionResyncMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResyncMFADevice = os.postActionResyncMFADevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
