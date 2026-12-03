import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPsd2Format = os.postPsd2Format.handler(async ({ input }) => { throw new Error('Not implemented') })
