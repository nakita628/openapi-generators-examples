import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContentAspectId = os.getContentAspectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentAspectIdCivixDocumentId = os.getContentAspectIdCivixDocumentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
