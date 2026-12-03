import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceCreditSpecificationRequestSchema } from '../components'

export const getActionModifyInstanceCreditSpecification = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceCreditSpecification',
    description:
      '<p>Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are <code>standard</code> and <code>unlimited</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      InstanceCreditSpecification: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(InstanceCreditSpecificationRequestSchema, z.any())),
      ),
      Action: z.literal('ModifyInstanceCreditSpecification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceCreditSpecification = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceCreditSpecification',
    description:
      '<p>Modifies the credit option for CPU usage on a running or stopped burstable performance instance. The credit options are <code>standard</code> and <code>unlimited</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyInstanceCreditSpecification'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
