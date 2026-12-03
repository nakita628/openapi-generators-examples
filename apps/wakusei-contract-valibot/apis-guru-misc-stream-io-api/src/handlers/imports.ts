import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImports = os.getImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImports = os.postImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportsId = os.getImportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
