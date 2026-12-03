import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessors = os.getAccessors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessors = os.postAccessors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccessorsAccessorId = os.getAccessorsAccessorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAccessorsAccessorId = os.deleteAccessorsAccessorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
