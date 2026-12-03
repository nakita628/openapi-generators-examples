import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'SourceIp?': type('string')
        .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
      'DestinationIp?': type('string')
        .and(/^([0-9]{1,3}.){3}[0-9]{1,3}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters')),
      Source: type('string'),
      'Destination?': type('string'),
      Protocol: type("'tcp' | 'udp'"),
      'DestinationPort?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 65535'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ClientToken: type('string'),
      'FilterAtSource?': type({
        'SourceAddress?': type(IpAddressSchema).and(
          type('unknown').describe('The source IPv4 address.'),
        ),
        'SourcePortRange?': type(RequestFilterPortRangeSchema).and(
          type('unknown').describe('The source port range.'),
        ),
        'DestinationAddress?': type(IpAddressSchema).and(
          type('unknown').describe('The destination IPv4 address.'),
        ),
        'DestinationPortRange?': type(RequestFilterPortRangeSchema).and(
          type('unknown').describe('The destination port range.'),
        ),
      }).describe(
        'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
      ),
      'FilterAtDestination?': type({
        'SourceAddress?': type(IpAddressSchema).and(
          type('unknown').describe('The source IPv4 address.'),
        ),
        'SourcePortRange?': type(RequestFilterPortRangeSchema).and(
          type('unknown').describe('The source port range.'),
        ),
        'DestinationAddress?': type(IpAddressSchema).and(
          type('unknown').describe('The destination IPv4 address.'),
        ),
        'DestinationPortRange?': type(RequestFilterPortRangeSchema).and(
          type('unknown').describe('The destination port range.'),
        ),
      }).describe(
        'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
      ),
      Action: type("'CreateNetworkInsightsPath'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'CreateNetworkInsightsPath'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
