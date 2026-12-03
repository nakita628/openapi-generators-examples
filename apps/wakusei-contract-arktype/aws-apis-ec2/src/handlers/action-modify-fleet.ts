import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyFleet = os.getActionModifyFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyFleet = os.postActionModifyFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
