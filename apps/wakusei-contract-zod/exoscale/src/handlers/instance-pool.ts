import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putInstancePoolIdScale = os.putInstancePoolIdScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancePool = os.getInstancePool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstancePool = os.postInstancePool.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstancePoolId = os.getInstancePoolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstancePoolId = os.putInstancePoolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancePoolId = os.deleteInstancePoolId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstancePoolIdField = os.deleteInstancePoolIdField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInstancePoolIdEvict = os.putInstancePoolIdEvict.handler(async ({ input }) => { throw new Error('Not implemented') })
