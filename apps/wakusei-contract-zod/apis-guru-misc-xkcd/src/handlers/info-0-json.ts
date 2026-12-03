import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInfo0Json = os.getInfo0Json.handler(async ({ input }) => { throw new Error('Not implemented') })
