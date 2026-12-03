import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParentsSha1CountCursor = os.getParentsSha1CountCursor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
