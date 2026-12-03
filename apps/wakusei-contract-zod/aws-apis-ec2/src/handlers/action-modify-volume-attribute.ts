import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVolumeAttribute = os.getActionModifyVolumeAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVolumeAttribute = os.postActionModifyVolumeAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
