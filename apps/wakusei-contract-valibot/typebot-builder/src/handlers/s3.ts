import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getS3PrivateRest = os.getS3PrivateRest.handler(async ({ input }) => { throw new Error('Not implemented') })
