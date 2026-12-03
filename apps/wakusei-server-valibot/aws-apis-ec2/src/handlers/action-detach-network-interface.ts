import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDetachNetworkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AttachmentId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DetachNetworkInterface'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachNetworkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DetachNetworkInterface',
    description: 'Detaches a network interface from an instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DetachNetworkInterface'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
