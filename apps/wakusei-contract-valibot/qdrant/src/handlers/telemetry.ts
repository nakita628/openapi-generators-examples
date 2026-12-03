import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTelemetry = os.getTelemetry.handler(async ({ input }) => { throw new Error('Not implemented') })
