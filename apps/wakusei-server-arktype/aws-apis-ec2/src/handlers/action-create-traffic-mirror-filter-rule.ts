import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntegerSchema } from '../components'

export const getActionCreateTrafficMirrorFilterRule = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTrafficMirrorFilterRule',
    description:
      '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorFilterId: type('string'),
      TrafficDirection: type("'ingress' | 'egress'"),
      RuleNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      RuleAction: type("'accept' | 'reject'"),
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
      DestinationCidrBlock: type('string'),
      SourceCidrBlock: type('string'),
      'Description?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'CreateTrafficMirrorFilterRule'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTrafficMirrorFilterRule = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTrafficMirrorFilterRule',
    description:
      '<p>Creates a Traffic Mirror filter rule.</p> <p>A Traffic Mirror rule defines the Traffic Mirror source traffic to mirror.</p> <p>You need the Traffic Mirror filter ID when you create the rule.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTrafficMirrorFilterRule'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
