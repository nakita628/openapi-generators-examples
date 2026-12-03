import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImagesFilename = os.getImagesFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putImagesFilename = os.putImagesFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImagesFilename = os.deleteImagesFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
