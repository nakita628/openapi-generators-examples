import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskExports = os.getTaskExports.handler(async ({ input }) => { throw new Error('Not implemented') })
