import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPayItems = os.getPayItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPayItems = os.postPayItems.handler(async ({ input }) => { throw new Error('Not implemented') })
