import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScrape = os.postScrape.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScrapeJobIdInteract = os.postScrapeJobIdInteract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScrapeJobIdInteract = os.deleteScrapeJobIdInteract.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScrapeJobId = os.getScrapeJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
