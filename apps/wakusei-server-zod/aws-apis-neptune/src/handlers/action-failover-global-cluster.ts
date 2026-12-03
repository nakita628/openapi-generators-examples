import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionFailoverGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=FailoverGlobalCluster',
    description:
      '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      TargetDbClusterIdentifier: z.string(),
      Action: z.literal('FailoverGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionFailoverGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=FailoverGlobalCluster',
    description:
      '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('FailoverGlobalCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
