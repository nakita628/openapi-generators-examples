import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClickwraps = os.getClickwraps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClickwraps = os.postClickwraps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClickwrapsId = os.getClickwrapsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteClickwrapsId = os.deleteClickwrapsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchClickwrapsId = os.patchClickwrapsId.handler(async ({ input }) => { throw new Error('Not implemented') })
