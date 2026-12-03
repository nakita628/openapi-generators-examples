import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportSnapshot = os.getActionImportSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionImportSnapshot = os.postActionImportSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
