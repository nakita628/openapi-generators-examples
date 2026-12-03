import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPirateGenerateInsult = os.getPirateGenerateInsult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPirateGenerateLoremIpsum = os.getPirateGenerateLoremIpsum.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPirateGenerateName = os.getPirateGenerateName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPirateTranslate = os.getPirateTranslate.handler(async ({ input }) => { throw new Error('Not implemented') })
