import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postActionSetQueueAttributes = os.postActionSetQueueAttributes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
