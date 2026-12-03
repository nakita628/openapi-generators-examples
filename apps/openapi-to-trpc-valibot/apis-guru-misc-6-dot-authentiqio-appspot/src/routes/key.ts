import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const keyRouter = t.router({
  postKey: t.procedure
    .output(
      v.partial(
        v.object({
          secret: v.pipe(v.string(), v.description('revoke key')),
          status: v.pipe(v.string(), v.description('registered')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKey: t.procedure
    .input(v.object({ email: v.string(), phone: v.string(), code: v.optional(v.string()) }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('pending or done')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeyPK: t.procedure
    .input(v.object({ PK: v.string() }))
    .output(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          status: v.string(),
          sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKeyPK: t.procedure
    .input(v.object({ PK: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeyPK: t.procedure
    .input(v.object({ PK: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeyPK: t.procedure
    .input(v.object({ PK: v.string(), secret: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headKeyPK: t.procedure.input(v.object({ PK: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
