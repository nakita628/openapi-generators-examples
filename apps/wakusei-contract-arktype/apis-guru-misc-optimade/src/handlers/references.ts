import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReferences = os.getReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReferencesEntryId = os.getReferencesEntryId.handler(async ({ input }) => { throw new Error('Not implemented') })
