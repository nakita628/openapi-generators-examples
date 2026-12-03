import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableVgwRoutePropagation = os.getActionDisableVgwRoutePropagation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDisableVgwRoutePropagation = os.postActionDisableVgwRoutePropagation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
