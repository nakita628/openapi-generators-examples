import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postJoinChannel = os.postJoinChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
