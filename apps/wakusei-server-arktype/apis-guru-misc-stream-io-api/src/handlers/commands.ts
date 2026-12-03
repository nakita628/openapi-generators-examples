import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  DeleteCommandResponseSchema,
  GetCommandResponseSchema,
  ListCommandsResponseSchema,
  UpdateCommandResponseSchema,
} from '../components'

export const getCommands = os
  .route({
    method: 'GET',
    path: '/commands',
    tags: ['Custom commands'],
    summary: 'List commands',
    description: 'Returns all custom commands',
    successDescription: 'Successful response',
  })
  .output(ListCommandsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommands = os
  .route({
    method: 'POST',
    path: '/commands',
    tags: ['Custom commands'],
    summary: 'Create command',
    description: 'Creates custom chat command',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateCommandRequestSchema)
  .output(CreateCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommandsName = os
  .route({
    method: 'GET',
    path: '/commands/{name}',
    tags: ['Custom commands'],
    summary: 'Get command',
    description: 'Returns custom command by its name',
    successDescription: 'Successful response',
  })
  .input(type({ name: type('string') }))
  .output(GetCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCommandsName = os
  .route({
    method: 'PUT',
    path: '/commands/{name}',
    tags: ['Custom commands'],
    summary: 'Update command',
    description: 'Updates custom chat command',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string').describe('Unique command name'),
      'Name?': type('string'),
      'args?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Arguments help text, shown in commands auto-completion'),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Description, shown in commands auto-completion'),
      'set?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Set name used for grouping commands'),
    }),
  )
  .output(UpdateCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommandsName = os
  .route({
    method: 'DELETE',
    path: '/commands/{name}',
    tags: ['Custom commands'],
    summary: 'Delete command',
    description: 'Deletes custom chat command',
    successDescription: 'Successful response',
  })
  .input(type({ name: type('string') }))
  .output(DeleteCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
