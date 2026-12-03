import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

export const getActionModifyInstanceAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceAttribute',
    description:
      '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceDestCheck: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      Attribute: v.optional(
        v.picklist([
          'instanceType',
          'kernel',
          'ramdisk',
          'userData',
          'disableApiTermination',
          'instanceInitiatedShutdownBehavior',
          'rootDeviceName',
          'blockDeviceMapping',
          'productCodes',
          'sourceDestCheck',
          'groupSet',
          'ebsOptimized',
          'sriovNetSupport',
          'enaSupport',
          'enclaveOptions',
          'disableApiStop',
        ]),
      ),
      BlockDeviceMapping: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([InstanceBlockDeviceMappingSpecificationSchema, v.any()])),
        ),
      ),
      DisableApiTermination: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      EbsOptimized: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      EnaSupport: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      GroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
        ),
      ),
      InstanceId: v.string(),
      InstanceInitiatedShutdownBehavior: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The attribute value. The value is case-sensitive.')),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a String.'),
        ),
      ),
      InstanceType: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The attribute value. The value is case-sensitive.')),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a String.'),
        ),
      ),
      Kernel: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The attribute value. The value is case-sensitive.')),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a String.'),
        ),
      ),
      Ramdisk: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The attribute value. The value is case-sensitive.')),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a String.'),
        ),
      ),
      SriovNetSupport: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The attribute value. The value is case-sensitive.')),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a String.'),
        ),
      ),
      UserData: v.optional(v.partial(v.object({ Value: v.intersect([BlobSchema, v.any()]) }))),
      Value: v.optional(v.string()),
      DisableApiStop: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      Action: v.literal('ModifyInstanceAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceAttribute',
    description:
      '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyInstanceAttribute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
