import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionStartActivityStream = os
  .route({
    method: 'GET',
    path: '/#Action=StartActivityStream',
    description:
      'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string(),
      Mode: z.enum(['sync', 'async']),
      KmsKeyId: z.string(),
      ApplyImmediately: z.stringbool().exactOptional(),
      EngineNativeAuditFieldsIncluded: z.stringbool().exactOptional(),
      Action: z.literal('StartActivityStream'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartActivityStream = os
  .route({
    method: 'POST',
    path: '/#Action=StartActivityStream',
    description:
      'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('StartActivityStream'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
