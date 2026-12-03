import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFormatQuery = os.getFormatQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFormatQuery = os.postFormatQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
