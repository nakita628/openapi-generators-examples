import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetTypeConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=SetTypeConfiguration',
    description:
      '<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and Region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It\'s strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href="https://docs.aws.amazon.com/">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TypeArn: z
        .string()
        .regex(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
        .max(1024)
        .exactOptional(),
      Configuration: z
        .string()
        .regex(/[\s\S]+/)
        .min(1)
        .max(204800),
      ConfigurationAlias: z
        .string()
        .regex(/^[a-zA-Z0-9]{1,256}$/)
        .min(1)
        .max(256)
        .exactOptional(),
      TypeName: z
        .string()
        .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
        .min(10)
        .max(204)
        .exactOptional(),
      Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
      Action: z.literal('SetTypeConfiguration'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetTypeConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=SetTypeConfiguration',
    description:
      '<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and Region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It\'s strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href="https://docs.aws.amazon.com/">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetTypeConfiguration'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
