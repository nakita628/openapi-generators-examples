import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUpdateRelatedItems = os.postUpdateRelatedItems.handler(async ({ input }) => { throw new Error('Not implemented') })
