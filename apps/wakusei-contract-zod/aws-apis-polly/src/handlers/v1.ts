import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1LexiconsLexiconName = os.getV1LexiconsLexiconName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1LexiconsLexiconName = os.putV1LexiconsLexiconName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1LexiconsLexiconName = os.deleteV1LexiconsLexiconName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Voices = os.getV1Voices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SynthesisTasksTaskId = os.getV1SynthesisTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Lexicons = os.getV1Lexicons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SynthesisTasks = os.getV1SynthesisTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SynthesisTasks = os.postV1SynthesisTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Speech = os.postV1Speech.handler(async ({ input }) => { throw new Error('Not implemented') })
