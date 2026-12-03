import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListDomains = os.getActionListDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListDomains = os.postActionListDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
