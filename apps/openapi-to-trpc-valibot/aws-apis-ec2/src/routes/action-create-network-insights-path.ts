import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsPathRouter = t.router({
  getActionCreateNetworkInsightsPath: t.procedure
    .input(
      v.object({
        SourceIp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/),
            v.minCodePoints(0),
            v.maxCodePoints(15),
          ),
        ),
        DestinationIp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^([0-9]{1,3}.){3}[0-9]{1,3}$/),
            v.minCodePoints(0),
            v.maxCodePoints(15),
          ),
        ),
        Source: v.string(),
        Destination: v.optional(v.string()),
        Protocol: v.picklist(['tcp', 'udp']),
        DestinationPort: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535)),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.string(),
        FilterAtSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The source IPv4 address.')),
                ]),
                SourcePortRange: v.intersect([
                  RequestFilterPortRangeSchema,
                  v.pipe(v.any(), v.description('The source port range.')),
                ]),
                DestinationAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The destination IPv4 address.')),
                ]),
                DestinationPortRange: v.intersect([
                  RequestFilterPortRangeSchema,
                  v.pipe(v.any(), v.description('The destination port range.')),
                ]),
              }),
            ),
            v.description(
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
            ),
          ),
        ),
        FilterAtDestination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The source IPv4 address.')),
                ]),
                SourcePortRange: v.intersect([
                  RequestFilterPortRangeSchema,
                  v.pipe(v.any(), v.description('The source port range.')),
                ]),
                DestinationAddress: v.intersect([
                  IpAddressSchema,
                  v.pipe(v.any(), v.description('The destination IPv4 address.')),
                ]),
                DestinationPortRange: v.intersect([
                  RequestFilterPortRangeSchema,
                  v.pipe(v.any(), v.description('The destination port range.')),
                ]),
              }),
            ),
            v.description(
              'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
            ),
          ),
        ),
        Action: v.literal('CreateNetworkInsightsPath'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsPath: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateNetworkInsightsPath'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
