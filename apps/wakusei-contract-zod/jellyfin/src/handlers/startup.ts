import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStartupComplete = os.postStartupComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStartupConfiguration = os.getStartupConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStartupConfiguration = os.postStartupConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStartupFirstUser = os.getStartupFirstUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStartupRemoteAccess = os.postStartupRemoteAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStartupUser = os.getStartupUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStartupUser = os.postStartupUser.handler(async ({ input }) => { throw new Error('Not implemented') })
