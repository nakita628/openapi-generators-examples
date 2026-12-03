import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAiAsk = os.postAiAsk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiTextGen = os.postAiTextGen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiExtract = os.postAiExtract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiExtractStructured = os.postAiExtractStructured.handler(async ({ input }) => { throw new Error('Not implemented') })
