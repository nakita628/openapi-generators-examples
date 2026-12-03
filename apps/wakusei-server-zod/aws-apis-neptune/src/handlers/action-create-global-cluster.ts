import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateGlobalCluster = os
  .route({
    method: 'GET',
    path: '/#Action=CreateGlobalCluster',
    description:
      '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalClusterIdentifier: z
        .string()
        .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
        .min(1)
        .max(255),
      SourceDBClusterIdentifier: z.string().exactOptional(),
      Engine: z.string().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      StorageEncrypted: z.stringbool().exactOptional(),
      Action: z.literal('CreateGlobalCluster'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateGlobalCluster = os
  .route({
    method: 'POST',
    path: '/#Action=CreateGlobalCluster',
    description:
      '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
