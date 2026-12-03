import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Embeddings = os.postV1Embeddings.handler(async ({ input }) => { throw new Error('Not implemented') })
