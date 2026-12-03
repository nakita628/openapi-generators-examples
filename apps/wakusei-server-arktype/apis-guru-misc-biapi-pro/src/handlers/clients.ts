import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClientSchema, FileSchema } from '../components'

export const getClients = os
  .route({
    method: 'GET',
    path: '/clients',
    tags: ['Administration'],
    summary: 'List clients',
    successDescription: 'clients',
  })
  .input(type({ 'expand?': type('string') }))
  .output(
    type({
      clients: type(ClientSchema).array(),
      'total?': type('number').describe('total number of results'),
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
  .input(type({ 'expand?': type('string') }))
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
    type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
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
    type({
      id_client: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'expand?': type('string'),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
