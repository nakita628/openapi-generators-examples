import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRevisionsDelete = os.postRevisionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
