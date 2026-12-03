import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteApplicationVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteApplicationVersion',
    description:
      '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      VersionLabel: z.string().min(1).max(100),
      DeleteSourceBundle: z.stringbool().exactOptional(),
      Action: z.literal('DeleteApplicationVersion'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteApplicationVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteApplicationVersion',
    description:
      '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteApplicationVersion'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
