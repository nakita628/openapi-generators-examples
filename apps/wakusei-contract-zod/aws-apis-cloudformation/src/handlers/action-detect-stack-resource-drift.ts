import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetectStackResourceDrift = os.getActionDetectStackResourceDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetectStackResourceDrift = os.postActionDetectStackResourceDrift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
