import { os } from '@orpc/server'
import * as z from 'zod'
import { GetServiceGraphResultSchema } from '../components'

export const postServiceGraph = os
  .route({
    method: 'POST',
    path: '/ServiceGraph',
    description:
      'Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the <a href="https://docs.aws.amazon.com/xray/index.html">Amazon Web Services X-Ray SDK</a>. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      StartTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The start of the time frame for which to generate a graph.' }),
      EndTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The end of the timeframe for which to generate a graph.' }),
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: 'The name of a group based on which you want to generate a graph.' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        })
        .exactOptional(),
    }),
  )
  .output(GetServiceGraphResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
