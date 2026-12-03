import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttributesComputed = os.getAttributesComputed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttributesComputed = os.postAttributesComputed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAttributesComputedId = os.putAttributesComputedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAttributesComputedId = os.deleteAttributesComputedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
