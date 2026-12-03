import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDistanceBetweenPairsOutputFormat = os.getDistanceBetweenPairsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDistanceBetweenPairsOutputFormat = os.postDistanceBetweenPairsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
