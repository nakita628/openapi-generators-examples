import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProductmodule = os.getProductmodule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProductmodule = os.postProductmodule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProductmoduleProductModuleNumber = os.getProductmoduleProductModuleNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProductmoduleProductModuleNumber = os.postProductmoduleProductModuleNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProductmoduleProductModuleNumber =
  os.deleteProductmoduleProductModuleNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
