import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArticles = os.getArticles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getArticlesCategories = os.getArticlesCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
