import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1betaToken = os.postV1betaToken.handler(async ({ input }) => { throw new Error('Not implemented') })
