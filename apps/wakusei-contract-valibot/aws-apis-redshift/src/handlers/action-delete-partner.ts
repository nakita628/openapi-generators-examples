import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeletePartner = os.getActionDeletePartner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeletePartner = os.postActionDeletePartner.handler(async ({ input }) => { throw new Error('Not implemented') })
