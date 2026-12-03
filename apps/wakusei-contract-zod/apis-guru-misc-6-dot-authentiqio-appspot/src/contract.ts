import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postKey: oc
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
    ),
  deleteKey: oc
    .route({
      method: 'DELETE',
      path: '/key',
      tags: ['key', 'delete'],
      description:
        'Revoke an Authentiq ID using email & phone.\n\nIf called with `email` and `phone` only, a verification code \nwill be sent by email. Do a second call adding `code` to \ncomplete the revocation.\n',
      successDescription: 'Successfully deleted',
    })
    .input(z.object({ email: z.string(), phone: z.string(), code: z.string().exactOptional() }))
    .output(
      z.object({ status: z.string().meta({ description: 'pending or done' }).exactOptional() }),
    ),
  getKeyPK: oc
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
    ),
  postKeyPK: oc
    .route({
      method: 'POST',
      path: '/key/{PK}',
      tags: ['key', 'post'],
      description:
        'update properties of an Authentiq ID.\n(not operational in v4; use PUT for now)\n\nv5: POST issuer-signed email & phone scopes in\na self-signed JWT\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successfully updated',
    })
    .input(z.object({ PK: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() })),
  putKeyPK: oc
    .route({
      method: 'PUT',
      path: '/key/{PK}',
      tags: ['key', 'put'],
      description:
        'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successfully updated',
    })
    .input(z.object({ PK: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() })),
  deleteKeyPK: oc
    .route({
      method: 'DELETE',
      path: '/key/{PK}',
      tags: ['key', 'delete'],
      description: 'Revoke an Identity (Key) with a revocation secret',
      successDescription: 'Successful response',
    })
    .input(z.object({ PK: z.string(), secret: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() })),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['login', 'post'],
      description:
        'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successful response',
    })
    .input(z.object({ callback: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'sent' }).exactOptional() })),
  postScope: oc
    .route({
      method: 'POST',
      path: '/scope',
      tags: ['scope', 'post'],
      description:
        'scope verification request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        test: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        job: z.string().meta({ description: '20-character ID' }).exactOptional(),
        status: z.string().meta({ description: 'waiting' }).exactOptional(),
      }),
    ),
  getScopeJob: oc
    .route({
      method: 'GET',
      path: '/scope/{job}',
      tags: ['scope', 'get'],
      description: 'get the status / current content of a verification job',
      successDescription: 'Successful response (JWT)',
    })
    .input(z.object({ job: z.string() }))
    .output(
      z.object({
        exp: z.int().exactOptional(),
        field: z.string().exactOptional(),
        sub: z
          .string()
          .meta({ description: 'base64safe encoded public signing key' })
          .exactOptional(),
      }),
    ),
  postScopeJob: oc
    .route({
      method: 'POST',
      path: '/scope/{job}',
      tags: ['scope', 'post'],
      description: 'this is a scope confirmation',
      successStatus: 202,
      successDescription: 'Successfully confirmed',
    })
    .input(z.object({ job: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() })),
  putScopeJob: oc
    .route({
      method: 'PUT',
      path: '/scope/{job}',
      tags: ['scope', 'put'],
      description:
        'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successfully updated',
    })
    .input(z.object({ job: z.string() })),
  deleteScopeJob: oc
    .route({
      method: 'DELETE',
      path: '/scope/{job}',
      tags: ['scope', 'delete'],
      description: 'delete a verification job',
      successDescription: 'Successfully deleted',
    })
    .input(z.object({ job: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() })),
}
