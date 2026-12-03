import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeleteSession = os.getDeleteSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeleteSession = os.postDeleteSession.handler(async ({ input }) => { throw new Error('Not implemented') })
