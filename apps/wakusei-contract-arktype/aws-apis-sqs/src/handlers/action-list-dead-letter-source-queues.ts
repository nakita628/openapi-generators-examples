import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActionListDeadLetterSourceQueues = os.postActionListDeadLetterSourceQueues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
