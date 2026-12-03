import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const post20140605EventsXAmzClientContext = os.post20140605EventsXAmzClientContext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
