import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDestinations = os.getDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDestinations = os.postDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDestinations = os.patchDestinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDestinationsArn = os.getDestinationsArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDestinationsArn = os.deleteDestinationsArn.handler(async ({ input }) => { throw new Error('Not implemented') })
