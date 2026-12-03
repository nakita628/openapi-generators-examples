import { os } from '@orpc/server'
import { type } from 'arktype'
import { TrafficMirrorSessionFieldSchema } from '../components'

export const getActionModifyTrafficMirrorSession = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTrafficMirrorSession',
    description: 'Modifies a Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficMirrorSessionId: type('string'),
      'TrafficMirrorTargetId?': type('string'),
      'TrafficMirrorFilterId?': type('string'),
      'PacketLength?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'SessionNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'VirtualNetworkId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Description?': type('string'),
      'RemoveField?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrafficMirrorSessionFieldSchema).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTrafficMirrorSession'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTrafficMirrorSession = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTrafficMirrorSession',
    description: 'Modifies a Traffic Mirror session.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyTrafficMirrorSession'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
