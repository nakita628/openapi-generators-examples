import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2InstagramHashtagsCleaner = os.getV2InstagramHashtagsCleaner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
