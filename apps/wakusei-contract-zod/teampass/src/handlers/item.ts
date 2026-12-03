import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getItemGet = os.getItemGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemInFolders = os.getItemInFolders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemFindByUrl = os.getItemFindByUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemGetOtp = os.getItemGetOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemChanges = os.getItemChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemAllTags = os.getItemAllTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postItemCreate = os.postItemCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putItemUpdate = os.putItemUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteItemDelete = os.deleteItemDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
