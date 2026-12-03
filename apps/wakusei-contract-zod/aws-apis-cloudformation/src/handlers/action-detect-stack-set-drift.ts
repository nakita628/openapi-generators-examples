import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetectStackSetDrift = os.getActionDetectStackSetDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetectStackSetDrift = os.postActionDetectStackSetDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
