import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableMFADevice = os.getActionEnableMFADevice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnableMFADevice = os.postActionEnableMFADevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
