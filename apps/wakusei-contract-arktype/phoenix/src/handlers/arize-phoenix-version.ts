import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArizePhoenixVersion = os.getArizePhoenixVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
