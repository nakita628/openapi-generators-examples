import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOverlays = os.getOverlays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOverlays = os.postOverlays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOverlaysId = os.getOverlaysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOverlaysId = os.deleteOverlaysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOverlaysId = os.patchOverlaysId.handler(async ({ input }) => { throw new Error('Not implemented') })
