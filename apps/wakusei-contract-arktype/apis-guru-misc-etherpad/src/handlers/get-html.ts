import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetHTML = os.getGetHTML.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetHTML = os.postGetHTML.handler(async ({ input }) => { throw new Error('Not implemented') })
