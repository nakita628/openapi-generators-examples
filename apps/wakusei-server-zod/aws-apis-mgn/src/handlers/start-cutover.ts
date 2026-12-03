import { os } from '@orpc/server'
import * as z from 'zod'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

export const postStartCutover = os
  .route({
    method: 'POST',
    path: '/StartCutover',
    description:
      'Launches a Cutover Instance for specific Source Servers. This command starts a LAUNCH job whose initiatedBy property is StartCutover and changes the SourceServer.lifeCycle.state property to CUTTING_OVER.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(200)
        .meta({ description: 'Start Cutover by Source Server IDs.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Start Cutover by Tags.' })
        .exactOptional(),
    }),
  )
  .output(StartCutoverResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
