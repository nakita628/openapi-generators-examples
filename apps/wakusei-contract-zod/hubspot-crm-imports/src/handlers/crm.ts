import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmImports202609 = os.getCrmImports202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmImports202609 = os.postCrmImports202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmImports202609ImportId = os.getCrmImports202609ImportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmImports202609ImportIdCancel = os.postCrmImports202609ImportIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmImports202609ImportIdErrors = os.getCrmImports202609ImportIdErrors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
