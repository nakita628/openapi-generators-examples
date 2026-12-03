import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPortouts = os.getPortouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortoutsId = os.getPortoutsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortoutsIdComments = os.getPortoutsIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPortoutsIdComments = os.postPortoutsIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPortoutsIdStatus = os.patchPortoutsIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
