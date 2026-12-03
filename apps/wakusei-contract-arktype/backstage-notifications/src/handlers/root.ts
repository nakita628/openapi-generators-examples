import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getId = os.getId.handler(async ({ input }) => { throw new Error('Not implemented') })
