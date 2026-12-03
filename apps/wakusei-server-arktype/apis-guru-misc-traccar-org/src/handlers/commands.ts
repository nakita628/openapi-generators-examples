import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'groupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(CommandSchema).array())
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
    type({
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(CommandSchema).array())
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
    type({
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'protocol?': type('string'),
      'textChannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(CommandTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandsId = os
  .route({
    method: 'PUT',
    path: '/commands/{id}',
    tags: ['Commands'],
    summary: 'Update a Saved Command',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': type({}),
      'description?': type('string'),
      'deviceId?': type('number.integer'),
      'type?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
