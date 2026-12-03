import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionImportInstance = os.getActionImportInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionImportInstance = os.postActionImportInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
