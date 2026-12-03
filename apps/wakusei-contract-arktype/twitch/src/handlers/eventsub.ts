import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsubConduits = os.getEventsubConduits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsubConduits = os.postEventsubConduits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsubConduits = os.deleteEventsubConduits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEventsubConduits = os.patchEventsubConduits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsubConduitsShards = os.getEventsubConduitsShards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEventsubConduitsShards = os.patchEventsubConduitsShards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEventsubSubscriptions = os.getEventsubSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsubSubscriptions = os.postEventsubSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEventsubSubscriptions = os.deleteEventsubSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
