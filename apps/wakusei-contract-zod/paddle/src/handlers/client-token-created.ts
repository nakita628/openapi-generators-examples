import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postClientTokenCreated = os.postClientTokenCreated.handler(async ({ input }) => { throw new Error('Not implemented') })
