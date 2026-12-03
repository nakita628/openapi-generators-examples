import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExitStandby = os.getActionExitStandby.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionExitStandby = os.postActionExitStandby.handler(async ({ input }) => { throw new Error('Not implemented') })
