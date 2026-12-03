import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSwapEnvironmentCNAMEs = os
  .route({
    method: 'GET',
    path: '/#Action=SwapEnvironmentCNAMEs',
    description: 'Swaps the CNAMEs of two environments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceEnvironmentId: v.optional(v.string()),
      SourceEnvironmentName: v.optional(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
      ),
      DestinationEnvironmentId: v.optional(v.string()),
      DestinationEnvironmentName: v.optional(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
      ),
      Action: v.literal('SwapEnvironmentCNAMEs'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSwapEnvironmentCNAMEs = os
  .route({
    method: 'POST',
    path: '/#Action=SwapEnvironmentCNAMEs',
    description: 'Swaps the CNAMEs of two environments.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('SwapEnvironmentCNAMEs'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
