import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCalculateAddition = os.postCalculateAddition.handler(async ({ input }) => { throw new Error('Not implemented') })
