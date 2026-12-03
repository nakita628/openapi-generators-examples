import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeScheduledInstanceAvailability =
  os.getActionDescribeScheduledInstanceAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeScheduledInstanceAvailability =
  os.postActionDescribeScheduledInstanceAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
