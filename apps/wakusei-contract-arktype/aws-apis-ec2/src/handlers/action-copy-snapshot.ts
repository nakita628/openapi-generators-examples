import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopySnapshot = os.getActionCopySnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCopySnapshot = os.postActionCopySnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
