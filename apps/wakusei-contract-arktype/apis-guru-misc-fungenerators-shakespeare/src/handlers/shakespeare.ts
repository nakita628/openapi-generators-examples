import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShakespeareGenerateInsult = os.getShakespeareGenerateInsult.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShakespeareGenerateLoremIpsum = os.getShakespeareGenerateLoremIpsum.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShakespeareGenerateName = os.getShakespeareGenerateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShakespeareQuote = os.getShakespeareQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShakespeareTranslate = os.getShakespeareTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
