import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItemsId = os.getItemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsIdChildren = os.getItemsIdChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsIdRelated = os.getItemsIdRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsIdVideos = os.getItemsIdVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemsItemIdNext = os.getItemsItemIdNext.handler(async ({ input }) => { throw new Error('Not implemented') })
