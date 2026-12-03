import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateCoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Cidr: v.string(),
      CoipPoolId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateCoipCidr'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCoipCidr',
    description: ' Creates a range of customer-owned IP addresses. ',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateCoipCidr'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
