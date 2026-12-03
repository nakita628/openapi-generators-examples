import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateTrunkInterface = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTrunkInterface',
    description:
      '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Removes an association between a branch network interface with a trunk network interface.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateTrunkInterface'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DisassociateTrunkInterface'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
