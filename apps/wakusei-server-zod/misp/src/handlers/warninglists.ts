import { os } from '@orpc/server'
import * as z from 'zod'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

export const getWarninglists = os
  .route({
    method: 'GET',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Get a list of warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(
    z.object({
      Warninglists: z
        .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglists = os
  .route({
    method: 'POST',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Search warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(
    z.object({
      Warninglists: z
        .array(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsToggleEnable = os
  .route({
    method: 'POST',
    path: '/warninglists/toggleEnable',
    tags: ['Warninglists'],
    summary: 'Enable/disable warninglists',
    successDescription: 'Toggle enable warninglists response',
  })
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z
        .string()
        .meta({ examples: ['1 warninglist(s) disabled'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWarninglistsViewWarninglistId = os
  .route({
    method: 'GET',
    path: '/warninglists/view/{warninglistId}',
    tags: ['Warninglists'],
    summary: 'Get warninglist by ID',
    successDescription: 'Get warninglists response',
  })
  .input(z.object({ warninglistId: WarninglistIdSchema }))
  .output(z.object({ Warninglist: WarninglistSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsCheckValue = os
  .route({
    method: 'POST',
    path: '/warninglists/checkValue',
    tags: ['Warninglists'],
    summary: 'Check if a list of values matches any warninglists',
    successDescription: 'List of values matching warninglists response',
  })
  .input(z.array(z.string().meta({ examples: ['10.128.0.2'] })))
  .output(
    z
      .object({})
      .meta({
        examples: [
          { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsUpdate = os
  .route({
    method: 'POST',
    path: '/warninglists/update',
    tags: ['Warninglists'],
    summary: 'Update warninglists',
    successDescription: 'List of values matching warninglists response',
  })
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().nullable().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Successfully updated 1 warninglists.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Successfully updated 1 warninglists.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/warninglists/update'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
