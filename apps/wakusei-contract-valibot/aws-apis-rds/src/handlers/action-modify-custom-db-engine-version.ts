import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyCustomDBEngineVersion = os.getActionModifyCustomDBEngineVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyCustomDBEngineVersion =
  os.postActionModifyCustomDBEngineVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
