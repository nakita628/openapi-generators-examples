import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRestoreRevision = os.getRestoreRevision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRestoreRevision = os.postRestoreRevision.handler(async ({ input }) => { throw new Error('Not implemented') })
