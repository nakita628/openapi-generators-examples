import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnection = os.getConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnection = os.postConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionConnectionId = os.getConnectionConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConnectionConnectionId = os.deleteConnectionConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConnectionMetadata = os.postConnectionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchConnectionMetadata = os.patchConnectionMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnectionConnectionIdMetadata = os.postConnectionConnectionIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchConnectionConnectionIdMetadata = os.patchConnectionConnectionIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
