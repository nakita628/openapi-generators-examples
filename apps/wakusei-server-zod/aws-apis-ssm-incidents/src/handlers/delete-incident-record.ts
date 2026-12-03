import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteIncidentRecordOutputSchema } from '../components'

export const postDeleteIncidentRecord = os
  .route({
    method: 'POST',
    path: '/deleteIncidentRecord',
    description: 'Delete an incident record from Incident Manager. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the incident record you are deleting.',
        }),
    }),
  )
  .output(DeleteIncidentRecordOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
