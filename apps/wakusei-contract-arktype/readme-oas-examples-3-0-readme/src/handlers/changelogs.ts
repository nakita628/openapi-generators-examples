import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChangelogs = os.getChangelogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChangelogs = os.postChangelogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChangelogsSlug = os.getChangelogsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChangelogsSlug = os.putChangelogsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChangelogsSlug = os.deleteChangelogsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
