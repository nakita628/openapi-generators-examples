import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportVolume = os.getActionImportVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionImportVolume = os.postActionImportVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
