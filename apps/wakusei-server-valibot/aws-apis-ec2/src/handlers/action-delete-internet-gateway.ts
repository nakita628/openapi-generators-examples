import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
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
      InternetGatewayId: v.string(),
      Action: v.literal('DeleteInternetGateway'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteInternetGateway',
    description:
      'Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteInternetGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
