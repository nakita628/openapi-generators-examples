import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWebConfigurationPage = os.getWebConfigurationPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebConfigurationPages = os.getWebConfigurationPages.handler(async ({ input }) => { throw new Error('Not implemented') })
