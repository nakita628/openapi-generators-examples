import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putPutImageRecipePolicy = os.putPutImageRecipePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
