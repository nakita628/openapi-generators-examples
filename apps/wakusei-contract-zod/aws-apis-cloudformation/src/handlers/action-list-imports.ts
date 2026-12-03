import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListImports = os.getActionListImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListImports = os.postActionListImports.handler(async ({ input }) => { throw new Error('Not implemented') })
