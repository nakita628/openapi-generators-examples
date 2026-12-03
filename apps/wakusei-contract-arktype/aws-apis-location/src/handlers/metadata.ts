import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetadataV0Keys = os.postMetadataV0Keys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataV0KeysKeyName = os.getMetadataV0KeysKeyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetadataV0KeysKeyName = os.deleteMetadataV0KeysKeyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMetadataV0KeysKeyName = os.patchMetadataV0KeysKeyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMetadataV0ListKeys = os.postMetadataV0ListKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
