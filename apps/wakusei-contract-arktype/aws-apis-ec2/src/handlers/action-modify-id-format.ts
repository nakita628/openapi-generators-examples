import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIdFormat = os.getActionModifyIdFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyIdFormat = os.postActionModifyIdFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
