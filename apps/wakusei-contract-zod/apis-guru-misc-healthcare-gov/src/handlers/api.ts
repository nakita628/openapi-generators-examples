import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiArticlesMediaTypeExtension = os.getApiArticlesMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiBlogMediaTypeExtension = os.getApiBlogMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiGlossaryMediaTypeExtension = os.getApiGlossaryMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiQuestionsMediaTypeExtension = os.getApiQuestionsMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiStatesMediaTypeExtension = os.getApiStatesMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTopicsMediaTypeExtension = os.getApiTopicsMediaTypeExtension.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
