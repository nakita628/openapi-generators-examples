import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStacks = os.getStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacks = os.postStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStacksStackId = os.getStacksStackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStacksStackId = os.deleteStacksStackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStacksStackId = os.patchStacksStackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStacksStackIdUninstall = os.postStacksStackIdUninstall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
