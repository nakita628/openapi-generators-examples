import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProcesses = os.getProcesses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProcessesProcessId = os.getProcessesProcessId.handler(async ({ input }) => { throw new Error('Not implemented') })
