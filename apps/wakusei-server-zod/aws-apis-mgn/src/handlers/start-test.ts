import { os } from '@orpc/server'
import * as z from 'zod'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

export const postStartTest = os
  .route({
    method: 'POST',
    path: '/StartTest',
    description:
      'Launches a Test Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartTest and changes the SourceServer.lifeCycle.state property to TESTING.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(200)
        .meta({ description: 'Start Test for Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Start Test by Tags.' })
        .exactOptional(),
    }),
  )
  .output(StartTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
