import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateStackSet = os.getActionUpdateStackSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateStackSet = os.postActionUpdateStackSet.handler(async ({ input }) => { throw new Error('Not implemented') })
