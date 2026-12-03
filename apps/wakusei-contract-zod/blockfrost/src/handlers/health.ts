import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHealth = os.getHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHealthClock = os.getHealthClock.handler(async ({ input }) => { throw new Error('Not implemented') })
