import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeregisterImage = os.getActionDeregisterImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeregisterImage = os.postActionDeregisterImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
