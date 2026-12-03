import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFinStart = os.postFinStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinReply = os.postFinReply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinCsat = os.postFinCsat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinCapabilities = os.postFinCapabilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinAsk = os.postFinAsk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinProceduresProcedureIdRun = os.postFinProceduresProcedureIdRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFinEscalate = os.postFinEscalate.handler(async ({ input }) => { throw new Error('Not implemented') })
