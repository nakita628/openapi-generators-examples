import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteCustomDBEngineVersion = os.getActionDeleteCustomDBEngineVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteCustomDBEngineVersion =
  os.postActionDeleteCustomDBEngineVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
