import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachInstances = os.getActionAttachInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAttachInstances = os.postActionAttachInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
