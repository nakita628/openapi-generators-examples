import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
