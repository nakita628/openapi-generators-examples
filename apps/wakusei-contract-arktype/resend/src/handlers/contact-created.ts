import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postContactCreated = os.postContactCreated.handler(async ({ input }) => { throw new Error('Not implemented') })
