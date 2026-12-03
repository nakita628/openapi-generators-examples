import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMigrationExchange = os.getMigrationExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
