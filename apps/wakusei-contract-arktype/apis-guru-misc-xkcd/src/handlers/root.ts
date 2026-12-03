import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComicIdInfo0Json = os.getComicIdInfo0Json.handler(async ({ input }) => { throw new Error('Not implemented') })
