import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListExports = os.getActionListExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListExports = os.postActionListExports.handler(async ({ input }) => { throw new Error('Not implemented') })
