import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AliasModelSchema,
  CreateAliasResponseModelSchema,
  DestinationModelSchema,
  GetAliasesModelSchema,
  MetaTagModelSchema,
  SnippetModelSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .input(v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }))
    .output(AliasModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliases: t.procedure
    .input(
      v.object({
        domainName: v.optional(v.string(), 'short.fyi'),
        aliasName: v.string(),
        destinations: v.optional(v.array(DestinationModelSchema)),
        metatags: v.optional(v.array(MetaTagModelSchema)),
        snippets: v.optional(v.array(SnippetModelSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(
      v.object({
        domainName: v.optional(v.string(), 'short.fyi'),
        aliasName: v.optional(v.string(), '@rnd'),
        destinations: v.optional(v.array(DestinationModelSchema)),
        metatags: v.optional(v.array(MetaTagModelSchema)),
        snippets: v.optional(v.array(SnippetModelSchema)),
      }),
    )
    .output(CreateAliasResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliases: t.procedure
    .input(v.object({ domainName: v.optional(v.string(), 'short.fyi'), aliasName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesAll: t.procedure
    .input(
      v.object({
        domainName: v.optional(v.string(), 'short.fyi'),
        continueFrom: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
      }),
    )
    .output(GetAliasesModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
