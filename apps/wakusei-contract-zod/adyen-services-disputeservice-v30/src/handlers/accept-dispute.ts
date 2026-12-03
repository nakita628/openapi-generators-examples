import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAcceptDispute = os.postAcceptDispute.handler(async ({ input }) => { throw new Error('Not implemented') })
