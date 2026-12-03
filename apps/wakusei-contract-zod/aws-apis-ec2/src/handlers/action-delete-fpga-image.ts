import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteFpgaImage = os.getActionDeleteFpgaImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteFpgaImage = os.postActionDeleteFpgaImage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
