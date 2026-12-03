import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGlobalwinescores = os.getGlobalwinescores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGlobalwinescoresLatest = os.getGlobalwinescoresLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
