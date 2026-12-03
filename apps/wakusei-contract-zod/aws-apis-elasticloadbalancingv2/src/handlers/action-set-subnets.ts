import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetSubnets = os.getActionSetSubnets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSetSubnets = os.postActionSetSubnets.handler(async ({ input }) => { throw new Error('Not implemented') })
