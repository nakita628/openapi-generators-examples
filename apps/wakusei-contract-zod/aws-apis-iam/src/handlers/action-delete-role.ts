import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteRole = os.getActionDeleteRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteRole = os.postActionDeleteRole.handler(async ({ input }) => { throw new Error('Not implemented') })
