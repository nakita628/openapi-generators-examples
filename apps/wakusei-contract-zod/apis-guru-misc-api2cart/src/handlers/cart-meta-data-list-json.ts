import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCartMetaDataListJson = os.getCartMetaDataListJson.handler(async ({ input }) => { throw new Error('Not implemented') })
