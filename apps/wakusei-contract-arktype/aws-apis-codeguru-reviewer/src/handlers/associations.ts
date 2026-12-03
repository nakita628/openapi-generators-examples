import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssociations = os.getAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssociations = os.postAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssociationsAssociationArn = os.getAssociationsAssociationArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAssociationsAssociationArn = os.deleteAssociationsAssociationArn.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
