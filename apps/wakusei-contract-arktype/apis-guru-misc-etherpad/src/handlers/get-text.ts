import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetText = os.getGetText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetText = os.postGetText.handler(async ({ input }) => { throw new Error('Not implemented') })
