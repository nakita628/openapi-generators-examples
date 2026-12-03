import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AliasListResponseSchema, AliasStructSchema, IdResponseSchema } from '../components'

const t = initTRPC.create()

export const ipaliasesRouter = t.router({
  getIpaliases: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'filter[alias]': v.string(),
          'filter[ip]': v.string(),
          'filter[capture_id]': v.string(),
        }),
      ),
    )
    .output(AliasListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpaliases: t.procedure
    .input(AliasStructSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpaliasesAliasId: t.procedure
    .input(
      v.object({
        aliasId: v.string(),
        id: v.optional(v.pipe(v.number(), v.integer())),
        guid: v.optional(v.string()),
        alias: v.optional(v.string()),
        ip: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        mask: v.optional(v.pipe(v.number(), v.integer())),
        capture_id: v.optional(v.string()),
        status: v.optional(v.boolean()),
        custom_image: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional image URL shown with this alias in the UI / enriched rows'),
          ),
        ),
        tag1: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. device type)'))),
        tag2: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. OS)'))),
        tag3: v.optional(v.string()),
        tag4: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpaliasesAliasId: t.procedure.input(v.object({ aliasId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
