import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSignatures = os.getSignatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignatures = os.postSignatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignaturesBatchDelete = os.postSignaturesBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSignaturesId = os.getSignaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSignaturesId = os.deleteSignaturesId.handler(async ({ input }) => { throw new Error('Not implemented') })
