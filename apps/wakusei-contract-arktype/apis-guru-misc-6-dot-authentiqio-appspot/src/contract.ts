import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'secret?': type('string').describe('revoke key'),
        'status?': type('string').describe('registered'),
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
    .input(type({ email: type('string'), phone: type('string'), 'code?': type('string') }))
    .output(type({ 'status?': type('string').describe('pending or done') })),
  getKeyPK: oc
    .route({
      method: 'GET',
      path: '/key/{PK}',
      tags: ['key', 'get'],
      description: 'Get public details of an Authentiq ID.\n',
      successDescription: 'Successfully retrieved',
    })
    .input(type({ PK: type('string') }))
    .output(
      type({
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': 'string',
        'sub?': type('string').describe('base64safe encoded public signing key'),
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
    .input(type({ PK: type('string') }))
    .output(type({ 'status?': type('string').describe('confirmed') })),
  putKeyPK: oc
    .route({
      method: 'PUT',
      path: '/key/{PK}',
      tags: ['key', 'put'],
      description:
        'Update Authentiq ID by replacing the object.\n\nv4: `JWT(sub,email,phone)` to bind email/phone hash; \n\nv5: POST issuer-signed email & phone scopes\nand PUT to update registration `JWT(sub, pk, devtoken, ...)`\n\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successfully updated',
    })
    .input(type({ PK: type('string') }))
    .output(type({ 'status?': type('string').describe('confirmed') })),
  deleteKeyPK: oc
    .route({
      method: 'DELETE',
      path: '/key/{PK}',
      tags: ['key', 'delete'],
      description: 'Revoke an Identity (Key) with a revocation secret',
      successDescription: 'Successful response',
    })
    .input(type({ PK: type('string'), secret: type('string') }))
    .output(type({ 'status?': type('string').describe('done') })),
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      tags: ['login', 'post'],
      description:
        'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successful response',
    })
    .input(type({ callback: type('string') }))
    .output(type({ 'status?': type('string').describe('sent') })),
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
      type({
        'test?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'job?': type('string').describe('20-character ID'),
        'status?': type('string').describe('waiting'),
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
    .input(type({ job: type('string') }))
    .output(
      type({
        'exp?': 'number.integer',
        'field?': 'string',
        'sub?': type('string').describe('base64safe encoded public signing key'),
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
    .input(type({ job: type('string') }))
    .output(type({ 'status?': type('string').describe('confirmed') })),
  putScopeJob: oc
    .route({
      method: 'PUT',
      path: '/scope/{job}',
      tags: ['scope', 'put'],
      description:
        'authority updates a JWT with its signature\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
      successDescription: 'Successfully updated',
    })
    .input(type({ job: type('string') })),
  deleteScopeJob: oc
    .route({
      method: 'DELETE',
      path: '/scope/{job}',
      tags: ['scope', 'delete'],
      description: 'delete a verification job',
      successDescription: 'Successfully deleted',
    })
    .input(type({ job: type('string') }))
    .output(type({ 'status?': type('string').describe('done') })),
}
