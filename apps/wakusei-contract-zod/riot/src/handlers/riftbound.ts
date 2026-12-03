import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRiftboundContentV1Contents = os.getRiftboundContentV1Contents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
