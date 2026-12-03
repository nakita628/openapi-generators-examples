import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustompages = os.getCustompages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustompages = os.postCustompages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustompagesSlug = os.getCustompagesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustompagesSlug = os.putCustompagesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustompagesSlug = os.deleteCustompagesSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
