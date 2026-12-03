import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemaExtensions = os.getSchemaExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemaExtensions = os.postSchemaExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemaExtensionsCount = os.getSchemaExtensionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemaExtensionsSchemaExtensionId = os.getSchemaExtensionsSchemaExtensionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSchemaExtensionsSchemaExtensionId =
  os.deleteSchemaExtensionsSchemaExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSchemaExtensionsSchemaExtensionId =
  os.patchSchemaExtensionsSchemaExtensionId.handler(async ({ input }) => { throw new Error('Not implemented') })
