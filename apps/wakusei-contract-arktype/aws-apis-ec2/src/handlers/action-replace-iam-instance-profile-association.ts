import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceIamInstanceProfileAssociation =
  os.getActionReplaceIamInstanceProfileAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReplaceIamInstanceProfileAssociation =
  os.postActionReplaceIamInstanceProfileAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
