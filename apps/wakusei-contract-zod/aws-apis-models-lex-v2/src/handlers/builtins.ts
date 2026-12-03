import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBuiltinsLocalesLocaleIdIntents = os.postBuiltinsLocalesLocaleIdIntents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBuiltinsLocalesLocaleIdSlottypes = os.postBuiltinsLocalesLocaleIdSlottypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
