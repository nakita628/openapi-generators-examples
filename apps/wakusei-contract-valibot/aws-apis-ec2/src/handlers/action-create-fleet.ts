import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateFleet = os.getActionCreateFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateFleet = os.postActionCreateFleet.handler(async ({ input }) => { throw new Error('Not implemented') })
