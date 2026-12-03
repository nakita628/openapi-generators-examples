import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteApplication = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteApplication',
    description:
      '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      TerminateEnvByForce: z.stringbool().exactOptional(),
      Action: z.literal('DeleteApplication'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteApplication = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteApplication',
    description:
      '<p>Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket.</p> <note> <p>You cannot delete an application that has a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteApplication'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
