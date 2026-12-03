import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCustomDBEngineVersion = os.getActionCreateCustomDBEngineVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateCustomDBEngineVersion =
  os.postActionCreateCustomDBEngineVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
