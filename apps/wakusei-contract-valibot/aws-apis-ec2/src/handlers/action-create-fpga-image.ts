import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateFpgaImage = os.getActionCreateFpgaImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateFpgaImage = os.postActionCreateFpgaImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
