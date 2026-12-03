import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateTrunkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTrunkInterface',
    description:
      '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.string(),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DisassociateTrunkInterface'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTrunkInterface = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTrunkInterface',
    description:
      '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DisassociateTrunkInterface'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
