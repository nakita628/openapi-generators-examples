import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSwapEnvironmentCNAMEs = os
  .route({
    method: 'GET',
    path: '/#Action=SwapEnvironmentCNAMEs',
    description: 'Swaps the CNAMEs of two environments.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SourceEnvironmentId: z.string().exactOptional(),
      SourceEnvironmentName: z.string().min(4).max(40).exactOptional(),
      DestinationEnvironmentId: z.string().exactOptional(),
      DestinationEnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('SwapEnvironmentCNAMEs'),
      Version: z.literal('2010-12-01'),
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
  .input(z.object({ Action: z.literal('SwapEnvironmentCNAMEs'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
