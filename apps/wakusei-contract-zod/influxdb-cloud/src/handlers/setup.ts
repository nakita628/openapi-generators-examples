import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetup = os.getSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetup = os.postSetup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetupUser = os.postSetupUser.handler(async ({ input }) => { throw new Error('Not implemented') })
