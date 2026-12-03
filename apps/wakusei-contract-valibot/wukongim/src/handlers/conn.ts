import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postConnRemove = os.postConnRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnKick = os.postConnKick.handler(async ({ input }) => { throw new Error('Not implemented') })
