import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCheckFormat = os.postCheckFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
