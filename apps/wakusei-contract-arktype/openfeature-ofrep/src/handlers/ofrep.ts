import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOfrepV1EvaluateFlagsKey = os.postOfrepV1EvaluateFlagsKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOfrepV1EvaluateFlags = os.postOfrepV1EvaluateFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
