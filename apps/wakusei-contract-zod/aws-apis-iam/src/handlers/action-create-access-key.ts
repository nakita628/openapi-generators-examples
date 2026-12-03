import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateAccessKey = os.getActionCreateAccessKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateAccessKey = os.postActionCreateAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
