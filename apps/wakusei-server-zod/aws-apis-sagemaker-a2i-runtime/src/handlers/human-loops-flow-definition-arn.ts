import { os } from '@orpc/server'
import * as z from 'zod'
import { ListHumanLoopsResponseSchema } from '../components'

export const getHumanLoopsFlowDefinitionArn = os
  .route({
    method: 'GET',
    path: '/human-loops#FlowDefinitionArn',
    description:
      'Returns information about human loops, given the specified parameters. If a human loop was deleted, it will not be included.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CreationTimeAfter: z.iso.datetime({ offset: true }).exactOptional(),
      CreationTimeBefore: z.iso.datetime({ offset: true }).exactOptional(),
      FlowDefinitionArn: z
        .string()
        .regex(/arn:aws[a-z\-]*:sagemaker:[a-z0-9\-]*:[0-9]{12}:flow-definition\/.*/)
        .max(1024),
      SortOrder: z.enum(['Ascending', 'Descending']).exactOptional(),
      NextToken: z.string().regex(/.*/).max(8192).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListHumanLoopsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
