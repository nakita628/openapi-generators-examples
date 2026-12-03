import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta2Name = os.getV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta2Name = os.deleteV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta2Name = os.patchV1beta2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2NameExportDocuments = os.postV1beta2NameExportDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta2NameImportDocuments = os.postV1beta2NameImportDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta2ParentFields = os.getV1beta2ParentFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta2ParentIndexes = os.getV1beta2ParentIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta2ParentIndexes = os.postV1beta2ParentIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
