import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEvents202609Send = os.postEvents202609Send.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEvents202609SendBatch = os.postEvents202609SendBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
