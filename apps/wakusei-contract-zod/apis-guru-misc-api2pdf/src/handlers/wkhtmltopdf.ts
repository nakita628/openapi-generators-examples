import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWkhtmltopdfHtml = os.postWkhtmltopdfHtml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWkhtmltopdfUrl = os.getWkhtmltopdfUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWkhtmltopdfUrl = os.postWkhtmltopdfUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
