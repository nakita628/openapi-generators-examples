import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetDefaultCreditSpecification = os
  .route({
    method: 'GET',
    path: '/#Action=GetDefaultCreditSpecification',
    description:
      '<p>Describes the default credit option for CPU usage of a burstable performance instance family.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceFamily: z.enum(['t2', 't3', 't3a', 't4g']),
      Action: z.literal('GetDefaultCreditSpecification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetDefaultCreditSpecification = os
  .route({
    method: 'POST',
    path: '/#Action=GetDefaultCreditSpecification',
    description:
      '<p>Describes the default credit option for CPU usage of a burstable performance instance family.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetDefaultCreditSpecification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
