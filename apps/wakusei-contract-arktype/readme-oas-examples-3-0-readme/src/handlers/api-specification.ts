import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiSpecification = os.getApiSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSpecification = os.postApiSpecification.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApiSpecificationId = os.putApiSpecificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiSpecificationId = os.deleteApiSpecificationId.handler(async ({ input }) => { throw new Error('Not implemented') })
