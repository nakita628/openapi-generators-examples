import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetConsoleScreenshot = os
  .route({
    method: 'GET',
    path: '/#Action=GetConsoleScreenshot',
    description:
      '<p>Retrieve a JPG-format screenshot of a running instance to help with troubleshooting.</p> <p>The returned content is Base64-encoded.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceId: z.string(),
      WakeUp: z.stringbool().exactOptional(),
      Action: z.literal('GetConsoleScreenshot'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetConsoleScreenshot = os
  .route({
    method: 'POST',
    path: '/#Action=GetConsoleScreenshot',
    description:
      '<p>Retrieve a JPG-format screenshot of a running instance to help with troubleshooting.</p> <p>The returned content is Base64-encoded.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetConsoleScreenshot'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
