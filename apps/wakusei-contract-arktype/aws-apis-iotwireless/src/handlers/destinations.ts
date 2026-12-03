import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDestinations = os.getDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDestinations = os.postDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDestinationsName = os.getDestinationsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDestinationsName = os.deleteDestinationsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDestinationsName = os.patchDestinationsName.handler(async ({ input }) => { throw new Error('Not implemented') })
