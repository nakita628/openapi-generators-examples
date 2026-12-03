import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCancelConversionTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelConversionTask',
    description:
      '<p>Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/CommandLineReference/ec2-cli-vmimport-export.html">Importing a Virtual Machine Using the Amazon EC2 CLI</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ConversionTaskId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      ReasonMessage: z.string().exactOptional(),
      Action: z.literal('CancelConversionTask'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelConversionTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelConversionTask',
    description:
      '<p>Cancels an active conversion task. The task can be the import of an instance or volume. The action removes all artifacts of the conversion, including a partially uploaded volume or instance. If the conversion is complete or is in the process of transferring the final disk image, the command fails and returns an exception.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/CommandLineReference/ec2-cli-vmimport-export.html">Importing a Virtual Machine Using the Amazon EC2 CLI</a>.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CancelConversionTask'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
