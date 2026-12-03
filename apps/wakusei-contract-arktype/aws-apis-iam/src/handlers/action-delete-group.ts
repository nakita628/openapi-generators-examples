import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteGroup = os.getActionDeleteGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteGroup = os.postActionDeleteGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
