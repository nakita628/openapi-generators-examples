import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMerge = os.postMerge.handler(async ({ input }) => { throw new Error('Not implemented') })
