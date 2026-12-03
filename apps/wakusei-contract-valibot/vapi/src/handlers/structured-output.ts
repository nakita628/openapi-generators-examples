import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStructuredOutput = os.getStructuredOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStructuredOutput = os.postStructuredOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStructuredOutputId = os.getStructuredOutputId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStructuredOutputId = os.deleteStructuredOutputId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStructuredOutputId = os.patchStructuredOutputId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStructuredOutputRun = os.postStructuredOutputRun.handler(async ({ input }) => { throw new Error('Not implemented') })
