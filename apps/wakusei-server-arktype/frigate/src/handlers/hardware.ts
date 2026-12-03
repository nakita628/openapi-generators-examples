import { os } from '@orpc/server'
import { type } from 'arktype'
import { DetectionHardwareSchema, HwaccelRecommendationSchema } from '../components'

export const getHardwareProbe = os
  .route({
    method: 'GET',
    path: '/hardware/probe',
    tags: ['Hardware'],
    summary: 'Probe Hardware',
    description:
      '**Access:** Admin role required.\n\nGet the object detection hardware attached to this system.\n\nArgs:\n    refresh: Probe again instead of returning the cached result\n\nReturns:\n    Every kind of detection hardware that was found',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(DetectionHardwareSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHardwareHwaccel = os
  .route({
    method: 'GET',
    path: '/hardware/hwaccel',
    tags: ['Hardware'],
    summary: 'Hwaccel Recommendation',
    description:
      "**Access:** Admin role required.\n\nGet the hardware decoding this system can do.\n\nArgs:\n    detector: Hardware key of the detection hardware in use, which biases\n        the recommendation toward that hardware's GPU\n    codecs: Comma separated codecs of the streams that will be decoded,\n        used to drop families that cannot decode one of them\n\nReturns:\n    The recommended family (empty when none fits) and every usable family",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'detector?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'codecs?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(HwaccelRecommendationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
