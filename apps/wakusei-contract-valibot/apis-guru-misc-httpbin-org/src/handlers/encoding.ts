import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEncodingUtf8 = os.getEncodingUtf8.handler(async ({ input }) => { throw new Error('Not implemented') })
