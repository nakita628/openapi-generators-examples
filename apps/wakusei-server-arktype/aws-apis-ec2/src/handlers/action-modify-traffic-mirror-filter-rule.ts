import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntegerSchema, TrafficMirrorFilterRuleFieldSchema } from '../components'

export const getActionModifyTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorFilterRule',
    description:
      '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorFilterRuleId: type('string'),
      'TrafficDirection?': type("'ingress' | 'egress'"),
      'RuleNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'RuleAction?': type("'accept' | 'reject'"),
      'DestinationPortRange?': type({
        'FromPort?': type(IntegerSchema).and(
          type('unknown').describe(
            'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
          ),
        ),
        'ToPort?': type(IntegerSchema).and(
          type('unknown').describe(
            'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
          ),
        ),
      }).describe('Information about the Traffic Mirror filter rule port range.'),
      'SourcePortRange?': type({
        'FromPort?': type(IntegerSchema).and(
          type('unknown').describe(
            'The first port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
          ),
        ),
        'ToPort?': type(IntegerSchema).and(
          type('unknown').describe(
            'The last port in the Traffic Mirror port range. This applies to the TCP and UDP protocols.',
          ),
        ),
      }).describe('Information about the Traffic Mirror filter rule port range.'),
      'Protocol?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DestinationCidrBlock?': type('string'),
      'SourceCidrBlock?': type('string'),
      'Description?': type('string'),
      'RemoveField?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficMirrorFilterRuleFieldSchema).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTrafficMirrorFilterRule'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTrafficMirrorFilterRule',
    description:
      '<p>Modifies the specified Traffic Mirror rule.</p> <p> <code>DestinationCidrBlock</code> and <code>SourceCidrBlock</code> must both be an IPv4 range or an IPv6 range.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyTrafficMirrorFilterRule'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
