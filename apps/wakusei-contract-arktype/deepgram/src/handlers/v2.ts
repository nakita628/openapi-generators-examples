import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2Speak = os.postV2Speak.handler(async ({ input }) => { throw new Error('Not implemented') })
