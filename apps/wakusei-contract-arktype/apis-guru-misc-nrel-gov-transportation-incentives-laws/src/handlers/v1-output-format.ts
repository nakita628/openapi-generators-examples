import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1OutputFormat = os.getV1OutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
