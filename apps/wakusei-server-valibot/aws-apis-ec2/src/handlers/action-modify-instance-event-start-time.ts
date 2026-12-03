import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyInstanceEventStartTime = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceEventStartTime',
    description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceId: v.string(),
      InstanceEventId: v.string(),
      NotBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Action: v.literal('ModifyInstanceEventStartTime'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceEventStartTime = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceEventStartTime',
    description: 'Modifies the start time for a scheduled Amazon EC2 instance event.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyInstanceEventStartTime'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
