import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChanges = os.getChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChanges = os.deleteChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
