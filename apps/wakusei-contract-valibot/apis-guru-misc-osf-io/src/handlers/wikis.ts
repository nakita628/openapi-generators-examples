import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWikisWikiId = os.getWikisWikiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWikisWikiIdContent = os.getWikisWikiIdContent.handler(async ({ input }) => { throw new Error('Not implemented') })
