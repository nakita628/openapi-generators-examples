import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventError = os.postEventError.handler(async ({ input }) => { throw new Error('Not implemented') })
