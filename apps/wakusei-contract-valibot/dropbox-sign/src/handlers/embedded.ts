import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEmbeddedEditUrlTemplateId = os.postEmbeddedEditUrlTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmbeddedSignUrlSignatureId = os.getEmbeddedSignUrlSignatureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
