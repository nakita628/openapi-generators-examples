import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRevisions = os.getRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRevisionsId = os.getRevisionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
