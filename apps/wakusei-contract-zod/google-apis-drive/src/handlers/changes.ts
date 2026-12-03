import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChanges = os.getChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChangesStartPageToken = os.getChangesStartPageToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChangesWatch = os.postChangesWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
