import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuiltinsIntentsSignature = os.getBuiltinsIntentsSignature.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBuiltinsIntents = os.getBuiltinsIntents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuiltinsSlottypes = os.getBuiltinsSlottypes.handler(async ({ input }) => { throw new Error('Not implemented') })
