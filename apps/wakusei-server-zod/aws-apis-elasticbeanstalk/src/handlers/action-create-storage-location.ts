import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateStorageLocation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateStorageLocation',
    description:
      'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateStorageLocation'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateStorageLocation = os
  .route({
    method: 'POST',
    path: '/#Action=CreateStorageLocation',
    description:
      'Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, <code>CreateStorageLocation</code> still returns the bucket name but does not create a new bucket.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateStorageLocation'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
