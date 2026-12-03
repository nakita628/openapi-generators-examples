import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IpAddressSchema,
  RequestFilterPortRangeSchema,
  TagSpecificationSchema,
} from '../components'

export const getActionCreateNetworkInsightsPath = os
  .route({
    method: 'GET',
    path: '/#Action=CreateNetworkInsightsPath',
    description:
      '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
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
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 65535 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(65535),
        ),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateNetworkInsightsPath = os
  .route({
    method: 'POST',
    path: '/#Action=CreateNetworkInsightsPath',
    description:
      '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('CreateNetworkInsightsPath'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
