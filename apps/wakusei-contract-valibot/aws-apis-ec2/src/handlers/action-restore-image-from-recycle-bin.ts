import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreImageFromRecycleBin = os.getActionRestoreImageFromRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreImageFromRecycleBin = os.postActionRestoreImageFromRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
