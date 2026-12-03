import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    )
    .output(AliasModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAliases: t.procedure
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
        destinations: z.array(DestinationModelSchema).exactOptional(),
        metatags: z.array(MetaTagModelSchema).exactOptional(),
        snippets: z.array(SnippetModelSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAliases: t.procedure
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string().default('@rnd').exactOptional(),
        destinations: z.array(DestinationModelSchema).exactOptional(),
        metatags: z.array(MetaTagModelSchema).exactOptional(),
        snippets: z.array(SnippetModelSchema).exactOptional(),
      }),
    )
    .output(CreateAliasResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAliases: t.procedure
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAliasesAll: t.procedure
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        continueFrom: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
      }),
    )
    .output(GetAliasesModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
