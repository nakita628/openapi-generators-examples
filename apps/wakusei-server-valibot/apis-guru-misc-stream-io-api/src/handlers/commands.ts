import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ name: v.string() }))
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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Unique command name'),
        v.metadata({ writeOnly: true }),
      ),
      Name: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      args: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Arguments help text, shown in commands auto-completion'),
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Description, shown in commands auto-completion'),
      ),
      set: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Set name used for grouping commands'),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(DeleteCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
