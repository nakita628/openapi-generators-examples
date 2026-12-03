import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifySubnetAttributeRouter = t.router({
  getActionModifySubnetAttribute: t.procedure
    .input(
      v.object({
        AssignIpv6AddressOnCreation: v.optional(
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
        MapPublicIpOnLaunch: v.optional(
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
        SubnetId: v.string(),
        MapCustomerOwnedIpOnLaunch: v.optional(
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
        CustomerOwnedIpv4Pool: v.optional(v.string()),
        EnableDns64: v.optional(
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
        PrivateDnsHostnameTypeOnLaunch: v.optional(v.picklist(['ip-name', 'resource-name'])),
        EnableResourceNameDnsARecordOnLaunch: v.optional(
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
        EnableResourceNameDnsAAAARecordOnLaunch: v.optional(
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
        EnableLniAtDeviceIndex: v.optional(v.pipe(v.number(), v.integer())),
        DisableLniAtDeviceIndex: v.optional(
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
        Action: v.literal('ModifySubnetAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySubnetAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ModifySubnetAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
