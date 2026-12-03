import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDelayDelay = os.getDelayDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDelayDelay = os.postDelayDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDelayDelay = os.putDelayDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDelayDelay = os.deleteDelayDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDelayDelay = os.patchDelayDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
