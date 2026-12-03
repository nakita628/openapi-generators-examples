import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntersectionsNearOutputFormat = os.getIntersectionsNearOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntersectionsNearestOutputFormat = os.getIntersectionsNearestOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntersectionsWithinOutputFormat = os.getIntersectionsWithinOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntersectionsIntersectionIDOutputFormat =
  os.getIntersectionsIntersectionIDOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
