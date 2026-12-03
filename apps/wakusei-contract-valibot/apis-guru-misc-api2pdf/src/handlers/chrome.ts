import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChromeHtml = os.postChromeHtml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChromeUrl = os.getChromeUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChromeUrl = os.postChromeUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
