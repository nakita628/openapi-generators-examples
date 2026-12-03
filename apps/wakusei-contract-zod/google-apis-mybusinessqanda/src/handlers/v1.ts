import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NameAnswersDelete = os.deleteV1NameAnswersDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Parent = os.getV1Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Parent = os.postV1Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAnswers = os.getV1ParentAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAnswersUpsert = os.postV1ParentAnswersUpsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
