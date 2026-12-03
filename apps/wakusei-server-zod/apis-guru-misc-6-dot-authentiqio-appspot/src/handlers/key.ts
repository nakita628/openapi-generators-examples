import { os } from '@orpc/server'
import * as z from 'zod'

export const postKey = os
  .route({
    method: 'POST',
    path: '/key',
    tags: ['key', 'post'],
    description:
      'Register a new ID `JWT(sub, devtoken)`\n\nv5: `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successStatus: 201,
    successDescription: 'Successfully registered',
  })
  .output(
    z.object({
      secret: z.string().meta({ description: 'revoke key' }).exactOptional(),
      status: z.string().meta({ description: 'registered' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKey = os
  .route({
    method: 'DELETE',
    path: '/key',
    tags: ['key', 'delete'],
    description:
      'Revoke an Authentiq ID using email & phone.\n\nIf called with `email` and `phone` only, a verification code \nwill be sent by email. Do a second call adding `code` to \ncomplete the revocation.\n',
    successDescription: 'Successfully deleted',
  })
  .input(z.object({ email: z.string(), phone: z.string(), code: z.string().exactOptional() }))
  .output(z.object({ status: z.string().meta({ description: 'pending or done' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeyPK = os
  .route({
    method: 'GET',
    path: '/key/{PK}',
    tags: ['key', 'get'],
    description: 'Get public details of an Authentiq ID.\n',
    successDescription: 'Successfully retrieved',
  })
  .input(z.object({ PK: z.string() }))
  .output(
    z.object({
      since: z.iso.datetime({ offset: true }).exactOptional(),
      status: z.string().exactOptional(),
      sub: z
        .string()
        .meta({ description: 'base64safe encoded public signing key' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeyPK = os
  .route({
    method: 'POST',
    path: '/key/{PK}',
    tags: ['key', 'post'],
    description:
      'update properties of an Authentiq ID.\n(not operational in v4; use PUT for now)\n\nv5: POST issuer-signed email & phone scopes in\na self-signed JWT\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successfully updated',
  })
  .input(z.object({ PK: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKeyPK = os
  .route({
    method: 'PUT',
    path: '/key/{PK}',
    tags: ['key', 'put'],
    description:
      'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    successDescription: 'Successfully updated',
  })
  .input(z.object({ PK: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeyPK = os
  .route({
    method: 'DELETE',
    path: '/key/{PK}',
    tags: ['key', 'delete'],
    description: 'Revoke an Identity (Key) with a revocation secret',
    successDescription: 'Successful response',
  })
  .input(z.object({ PK: z.string(), secret: z.string() }))
  .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
