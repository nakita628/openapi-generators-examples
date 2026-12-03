import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClientSchema, FileSchema } from '../components'

export const getClients = os
  .route({
    method: 'GET',
    path: '/clients',
    tags: ['Administration'],
    summary: 'List clients',
    successDescription: 'clients',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      clients: v.array(ClientSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClients = os
  .route({
    method: 'POST',
    path: '/clients',
    tags: ['Administration'],
    summary: 'Create a client',
    successDescription: 'Successful POST on Client resource',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientsIdClient = os
  .route({
    method: 'GET',
    path: '/clients/{id_client}',
    tags: ['Administration'],
    summary: 'Get information about a client',
    description:
      'If you use the manage_token or a configuration token, you will get also the client secret.<br><br>',
    successDescription: 'Successful GET on Client resource',
  })
  .input(
    v.object({
      id_client: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientsIdClient = os
  .route({
    method: 'PUT',
    path: '/clients/{id_client}',
    tags: ['Administration'],
    summary: 'Update a client',
    successDescription: 'Successful PUT on Client resource',
  })
  .input(
    v.object({
      id_client: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClientsIdClient = os
  .route({
    method: 'DELETE',
    path: '/clients/{id_client}',
    tags: ['Administration'],
    summary: 'Delete a client',
    successDescription: 'Successful DELETE on Client resource',
  })
  .input(
    v.object({
      id_client: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientsIdClientLogo = os
  .route({
    method: 'POST',
    path: '/clients/{id_client}/logo',
    tags: ['Administration'],
    summary: 'Update the client logo',
    successDescription: 'Successful POST on File resource',
  })
  .input(
    v.object({
      id_client: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClientsIdClientLogo = os
  .route({
    method: 'DELETE',
    path: '/clients/{id_client}/logo',
    tags: ['Administration'],
    summary: 'Delete the client logo',
    successDescription: 'Successful DELETE on File resource',
  })
  .input(
    v.object({
      id_client: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
