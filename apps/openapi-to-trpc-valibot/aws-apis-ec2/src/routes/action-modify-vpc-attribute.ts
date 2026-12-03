import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BooleanSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcAttributeRouter = t.router({
  getActionModifyVpcAttribute: t.procedure
    .input(
      v.object({
        EnableDnsHostnames: v.optional(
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
        EnableDnsSupport: v.optional(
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
        VpcId: v.string(),
        EnableNetworkAddressUsageMetrics: v.optional(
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
        Action: v.literal('ModifyVpcAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcAttribute: t.procedure
    .input(v.object({ Action: v.literal('ModifyVpcAttribute'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
