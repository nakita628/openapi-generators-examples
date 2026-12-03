import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSession = os.getSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSession = os.postSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSession = os.deleteSession.handler(async ({ input }) => { throw new Error('Not implemented') })
