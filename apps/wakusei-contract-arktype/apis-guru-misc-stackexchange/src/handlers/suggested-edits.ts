import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuggestedEdits = os.getSuggestedEdits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuggestedEditsIds = os.getSuggestedEditsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
