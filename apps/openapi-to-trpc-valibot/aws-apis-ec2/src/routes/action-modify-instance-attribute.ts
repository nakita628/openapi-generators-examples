import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceAttributeRouter = t.router({
  getActionModifyInstanceAttribute: t.procedure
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
          v.array(v.intersect([InstanceBlockDeviceMappingSpecificationSchema, v.any()])),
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
        DryRun: v.optional(v.boolean()),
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
        GroupId: v.optional(v.array(v.intersect([SecurityGroupIdSchema, v.any()]))),
        InstanceId: v.string(),
        InstanceInitiatedShutdownBehavior: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Value: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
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
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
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
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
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
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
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
                  v.pipe(
                    v.any(),
                    v.description('The attribute value. The value is case-sensitive.'),
                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyInstanceAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
