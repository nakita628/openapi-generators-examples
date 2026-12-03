import { os } from '@orpc/server'
import * as v from 'valibot'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

export const getVarz = os
  .route({
    method: 'GET',
    path: '/varz',
    tags: ['Monitoring'],
    summary: 'Get System Variables',
    description: 'Get system variables and metrics',
    successDescription: 'System variables and metrics',
  })
  .input(
    v.object({
      show: v.optional(v.literal('conn')),
      conn_limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      node_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(VarzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVarzSetting = os
  .route({
    method: 'GET',
    path: '/varz/setting',
    tags: ['Monitoring'],
    summary: 'Get System Settings',
    description: 'Get system configuration settings',
    successDescription: 'System settings',
  })
  .output(SystemSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
