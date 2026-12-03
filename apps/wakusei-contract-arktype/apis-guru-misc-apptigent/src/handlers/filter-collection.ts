import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFilterCollection = os.postFilterCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
