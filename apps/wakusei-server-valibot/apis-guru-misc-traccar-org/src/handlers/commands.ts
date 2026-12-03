import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      refresh: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(CommandSchema))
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
    v.object({
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(CommandSchema))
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
    v.object({
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      protocol: v.optional(v.string()),
      textChannel: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(CommandTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandsId = os
  .route({
    method: 'PUT',
    path: '/commands/{id}',
    tags: ['Commands'],
    summary: 'Update a Saved Command',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attributes: v.optional(v.partial(v.object({}))),
      description: v.optional(v.string()),
      deviceId: v.optional(v.pipe(v.number(), v.integer())),
      type: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
