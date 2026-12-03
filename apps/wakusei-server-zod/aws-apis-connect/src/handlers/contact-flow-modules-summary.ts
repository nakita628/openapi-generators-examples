import { os } from '@orpc/server'
import * as z from 'zod'
import { ListContactFlowModulesResponseSchema } from '../components'

export const getContactFlowModulesSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/contact-flow-modules-summary/{InstanceId}',
    description:
      'Provides information about the flow modules for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      state: z.enum(['ACTIVE', 'ARCHIVED']).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListContactFlowModulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
