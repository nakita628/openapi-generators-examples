import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGoalRelationshipsGoalRelationshipGid =
  os.getGoalRelationshipsGoalRelationshipGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGoalRelationshipsGoalRelationshipGid =
  os.putGoalRelationshipsGoalRelationshipGid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGoalRelationships = os.getGoalRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
