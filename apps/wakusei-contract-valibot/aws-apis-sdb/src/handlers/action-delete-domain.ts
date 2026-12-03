import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDomain = os.getActionDeleteDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteDomain = os.postActionDeleteDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
