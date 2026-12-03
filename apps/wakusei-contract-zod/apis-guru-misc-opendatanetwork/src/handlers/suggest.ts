import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuggestV1Type = os.getSuggestV1Type.handler(async ({ input }) => { throw new Error('Not implemented') })
