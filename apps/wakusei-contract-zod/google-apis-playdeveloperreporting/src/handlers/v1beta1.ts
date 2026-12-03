import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameQuery = os.postV1beta1NameQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentAnomalies = os.getV1beta1ParentAnomalies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentErrorIssuesSearch = os.getV1beta1ParentErrorIssuesSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentErrorReportsSearch = os.getV1beta1ParentErrorReportsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
