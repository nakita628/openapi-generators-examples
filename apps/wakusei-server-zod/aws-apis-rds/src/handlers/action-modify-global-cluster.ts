import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyGlobalCluster',
    description:
      '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z.string().exactOptional(),
      NewGlobalClusterIdentifier: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
      Action: z.literal('ModifyGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyGlobalCluster',
    description:
      '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyGlobalCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
