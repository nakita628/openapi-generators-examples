import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInboxes = os.getInboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboxes = os.postInboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxId = os.getInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInboxesInboxId = os.deleteInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInboxesInboxId = os.patchInboxesInboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInboxesInboxIdDocumentVersions = os.getInboxesInboxIdDocumentVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboxesInboxIdDocuments = os.getInboxesInboxIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInboxesInboxIdDocuments = os.deleteInboxesInboxIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInboxesInboxIdPaginated = os.getInboxesInboxIdPaginated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInboxesInboxIdReprocess = os.postInboxesInboxIdReprocess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
