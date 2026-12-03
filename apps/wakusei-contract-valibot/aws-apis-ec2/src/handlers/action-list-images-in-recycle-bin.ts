import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListImagesInRecycleBin = os.getActionListImagesInRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListImagesInRecycleBin = os.postActionListImagesInRecycleBin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
