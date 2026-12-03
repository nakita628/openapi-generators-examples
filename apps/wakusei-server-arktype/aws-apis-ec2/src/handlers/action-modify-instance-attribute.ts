import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'SourceDestCheck?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'Attribute?': type(
        "'instanceType' | 'kernel' | 'ramdisk' | 'userData' | 'disableApiTermination' | 'instanceInitiatedShutdownBehavior' | 'rootDeviceName' | 'blockDeviceMapping' | 'productCodes' | 'sourceDestCheck' | 'groupSet' | 'ebsOptimized' | 'sriovNetSupport' | 'enaSupport' | 'enclaveOptions' | 'disableApiStop'",
      ),
      'BlockDeviceMapping?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(InstanceBlockDeviceMappingSpecificationSchema).and('unknown')).array(),
      ),
      'DisableApiTermination?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EbsOptimized?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'EnaSupport?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      'GroupId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      InstanceId: type('string'),
      'InstanceInitiatedShutdownBehavior?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'InstanceType?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'Kernel?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'Ramdisk?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'SriovNetSupport?': type({
        'Value?': type(StringSchema).and(
          type('unknown').describe('The attribute value. The value is case-sensitive.'),
        ),
      }).describe('Describes a value for a resource attribute that is a String.'),
      'UserData?': type({ 'Value?': type(BlobSchema).and('unknown') }),
      'Value?': type('string'),
      'DisableApiStop?': type({
        'Value?': type(BooleanSchema).and(
          type('unknown').describe(
            'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
          ),
        ),
      }).describe('Describes a value for a resource attribute that is a Boolean value.'),
      Action: type("'ModifyInstanceAttribute'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyInstanceAttribute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
