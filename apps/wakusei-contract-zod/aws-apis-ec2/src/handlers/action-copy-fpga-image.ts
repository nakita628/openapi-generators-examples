import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyFpgaImage = os.getActionCopyFpgaImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCopyFpgaImage = os.postActionCopyFpgaImage.handler(async ({ input }) => { throw new Error('Not implemented') })
