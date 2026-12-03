import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListVirtualMFADevices = os.getActionListVirtualMFADevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListVirtualMFADevices = os.postActionListVirtualMFADevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
