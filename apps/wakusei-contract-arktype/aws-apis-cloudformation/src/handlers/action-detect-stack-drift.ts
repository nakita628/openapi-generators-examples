import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetectStackDrift = os.getActionDetectStackDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetectStackDrift = os.postActionDetectStackDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
