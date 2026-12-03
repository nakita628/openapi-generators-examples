import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableVgwRoutePropagation = os.getActionEnableVgwRoutePropagation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionEnableVgwRoutePropagation = os.postActionEnableVgwRoutePropagation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
