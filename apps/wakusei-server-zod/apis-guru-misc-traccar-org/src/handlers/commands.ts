import { os } from '@orpc/server'
import * as z from 'zod'
import { CommandSchema, CommandTypeSchema } from '../components'

export const getCommands = os
  .route({
    method: 'GET',
    path: '/commands',
    tags: ['Commands'],
    summary: 'Fetch a list of Saved Commands',
    description: 'Without params, it returns a list of Saved Commands the user has access to',
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      refresh: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(CommandSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommands = os
  .route({
    method: 'POST',
    path: '/commands',
    tags: ['Commands'],
    summary: 'Create a Saved Command',
  })
  .input(CommandSchema)
  .output(CommandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandsSend = os
  .route({
    method: 'GET',
    path: '/commands/send',
    tags: ['Commands'],
    summary: 'Fetch a list of Saved Commands supported by Device at the moment',
    description:
      'Return a list of saved commands linked to Device and its groups, filtered by current Device protocol support',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CommandSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommandsSend = os
  .route({
    method: 'POST',
    path: '/commands/send',
    tags: ['Commands'],
    summary: 'Dispatch commands to device',
    description: 'Dispatch a new command or Saved Command if _body.id_ set',
    successDescription: 'Command sent',
  })
  .input(CommandSchema)
  .output(CommandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandsTypes = os
  .route({
    method: 'GET',
    path: '/commands/types',
    tags: ['Commands'],
    summary:
      'Fetch a list of available Commands for the Device or all possible Commands if Device ommited',
  })
  .input(
    z.object({
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      protocol: z.string().exactOptional(),
      textChannel: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(CommandTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandsId = os
  .route({
    method: 'PUT',
    path: '/commands/{id}',
    tags: ['Commands'],
    summary: 'Update a Saved Command',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attributes: z.object({}).exactOptional(),
      description: z.string().exactOptional(),
      deviceId: z.int().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(CommandSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandsId = os
  .route({
    method: 'DELETE',
    path: '/commands/{id}',
    tags: ['Commands'],
    summary: 'Delete a Saved Command',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
