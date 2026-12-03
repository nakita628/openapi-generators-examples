import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ name: z.string() }))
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
    z.object({
      name: z.string().meta({ description: 'Unique command name', writeOnly: true }),
      Name: z.string().meta({ writeOnly: true }).exactOptional(),
      args: z
        .string()
        .max(255)
        .meta({ description: 'Arguments help text, shown in commands auto-completion' })
        .exactOptional(),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Description, shown in commands auto-completion' }),
      set: z
        .string()
        .max(255)
        .meta({ description: 'Set name used for grouping commands' })
        .exactOptional(),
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
  .input(z.object({ name: z.string() }))
  .output(DeleteCommandResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
