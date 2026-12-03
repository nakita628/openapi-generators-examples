import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmailHardBounces = os.getEmailHardBounces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailUnsubscribes = os.getEmailUnsubscribes.handler(async ({ input }) => { throw new Error('Not implemented') })
