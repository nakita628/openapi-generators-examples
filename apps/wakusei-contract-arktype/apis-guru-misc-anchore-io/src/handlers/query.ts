import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueryImagesByPackage = os.getQueryImagesByPackage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryImagesByVulnerability = os.getQueryImagesByVulnerability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueryVulnerabilities = os.getQueryVulnerabilities.handler(async ({ input }) => { throw new Error('Not implemented') })
