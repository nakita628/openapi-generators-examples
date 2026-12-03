import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportImage = os.getActionImportImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionImportImage = os.postActionImportImage.handler(async ({ input }) => { throw new Error('Not implemented') })
