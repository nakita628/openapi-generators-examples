import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postReindex = os.postReindex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReindexTaskIdRethrottle = os.postReindexTaskIdRethrottle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
