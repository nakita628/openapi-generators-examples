import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListGroups = os.getActionListGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListGroups = os.postActionListGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
