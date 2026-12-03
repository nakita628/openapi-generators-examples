import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRemoveSourceServerAction = os.postRemoveSourceServerAction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
