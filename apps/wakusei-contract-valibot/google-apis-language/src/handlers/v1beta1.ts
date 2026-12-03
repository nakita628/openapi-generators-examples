import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1beta1DocumentsAnalyzeEntities = os.postV1beta1DocumentsAnalyzeEntities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1DocumentsAnalyzeSentiment = os.postV1beta1DocumentsAnalyzeSentiment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1DocumentsAnalyzeSyntax = os.postV1beta1DocumentsAnalyzeSyntax.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1DocumentsAnnotateText = os.postV1beta1DocumentsAnnotateText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
